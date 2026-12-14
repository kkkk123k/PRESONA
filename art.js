'use strict';
// A silent, abstract visualisation. No notes or audio are read from the experiment.
(()=>{
  const canvas=document.getElementById('ribbon');
  const ctx=canvas.getContext('2d');
  const toggle=document.getElementById('motion');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  let paused=reduce.matches, visible=false, frame=0, last=0, phase=0;
  let w=0,h=0,hover=-1,bend=0,target=0;
  const {cos,sin,exp,pow}=Math;
  const bell=(x,centre,r)=>exp(-(((x-centre)/r)**2));
  const clamp=x=>Math.max(0,Math.min(1,x));
  function smooth(x){ x=clamp(x); return x*x*(3-2*x); }
  // Fixed grain keeps the paper texture in place while the line field moves.
  let seed=1729;
  const rand=()=>{seed=seed*16807%2147483647;return seed/2147483647;};
  const particles=Array.from({length:1850},()=>[rand(),rand(),rand(),rand()]);
  const marks=Array.from({length:168},()=>[rand(),rand(),rand(),rand()]);
  function draw(t){
    ctx.clearRect(0,0,w,h);
    ctx.lineCap='round';
    const mid=h*.5;
    const limit=y=>{
      const n=(y-mid)/h;
      const a=Math.abs(n);
      return mid+h*Math.sign(n)*(a<.28?a:.28+.17*Math.tanh((a-.28)/.17));
    };
    const mobile=w<700;
    const colour=ctx.createLinearGradient(0,0,w,0);
    for(const [x,c] of [[0,'#67b3a4'],[.19,'#197e70'],[.36,'#006b5c'],[.49,'#3a8378'],[.57,'#bd9670'],[.68,'#ce6941'],[.84,'#cb5833'],[1,'#efad82']])colour.addColorStop(x,c);
    ctx.strokeStyle=colour;ctx.fillStyle=colour;
    // Precompute the spine, signed spread and twist of each cross-section.
    const count=Math.ceil(w/2);
    const points=[];
    for(let i=0;i<=count;i++){
      const x=i/count;
      const drift=.009*sin(t*.49);
      const rise=bell(x,.31+drift,.077),fall=bell(x,.431,.072);
      const echo=bell(x,.692-drift,.098);
      const a=smooth((x-.03)/.23),b=smooth((x-.45)/.24);
      const body=.23*rise-.18*fall+.052*sin(x*26+t*.48)*a;
      const spread=.035+.20*bell(x,.286,.155)+.20*bell(x,.49,.11)+.28*echo+.10*bell(x,.875,.09);
      const cycle=13*x+t*.24;
      const centre=mid-h*(body*(1-b)+b*(.142*echo+.035)*sin(x*33-t*.65+.6))
        +h*bend*bell(x,hover,.085);
      const twist=cos(19*x+.33*sin(t*.55)+.52)*spread*h;
      const curve=sin(cycle+.7)*spread*h*.76;
      const amp=(.015+.04*a+.124*echo+.027*bell(x,.88,.12))*h;
      points.push({x:x*w,centre,twist,curve,amp,a,b,spread});
    }
    ctx.lineWidth=.65;
    ctx.globalAlpha=.16;
    for(let i=0;i<=40;i++){
      const x=Math.round(i*w/40)+.5,span=i%5===0?9:3;
      ctx.beginPath();ctx.moveTo(x,mid-span);ctx.lineTo(x,mid+span);ctx.stroke();
    }
    for(const [x,y,r,f] of particles){
      const p=points[Math.round(x*count)];
      const py=p.centre+(y-.5)*h*(.26+p.spread*1.8+.27*f);
      if(py<4 || py>h-4)continue;
      ctx.globalAlpha=(.15+.45*r)*Math.min(1,Math.min(py,h-py)/34);
      ctx.fillRect(p.x,py,.4+f,.4+f);
    }
    // An engraved ribbon: the order of the lines reverses at each fold.
    const lines=mobile?53:86;
    for(let j=0;j<lines;j++){
      const u=2*j/(lines-1)-1;
      const start=Math.floor(count*(.025+.17*marks[j][2]));
      ctx.globalAlpha=(mobile?.43:.51)+.24*sin(j*13);
      ctx.lineWidth=j%9===0?1.1:.64;
      ctx.beginPath();
      for(let i=start;i<=count;i++){
        const p=points[i],x=i/count;
        const y=p.centre + u*p.twist + (1-u*u)*p.curve
          +p.amp*sin(32*x+u*3.2-t*.61)*(1-.55*u*u)
          +p.b*p.amp*.26*sin(63*x+u*5+t*.42);
        if(i===start)ctx.moveTo(p.x,limit(y));
        else ctx.lineTo(p.x,limit(y));
      }
      ctx.stroke();
    }
    // Short discrete strokes on the left, vertical overtones on the right.
    for(const [x,y,r,f] of marks){
      const px=Math.floor(x*25)/25*.28;
      const p=points[Math.round(px*count)];
      const py=mid+(Math.floor(y*21)-10)*h*.027-.08*h*sin(px*21)+.45*(p.centre-mid);
      const alpha=(1-smooth((px-.105)/.17));
      ctx.globalAlpha=alpha*(.28+.69*f);
      ctx.fillRect(px*w,py,Math.max(3,w*(.003+.024*r)),mobile?1.8:2.8);
    }
    const dx=mobile?3:3.7;
    for(let i=Math.floor(.54*w/dx);i*dx<w;i++){
      const x=i*dx/w, r=particles[i%particles.length];
      const shape=smooth((x-.54)/.16)*(.16+.77*bell(x,.78,.068)+.44*bell(x,.925,.05));
      const height=(.09+.28*r[2]+.08*cos(i*1.1+t))*h*shape;
      ctx.globalAlpha=.38+.45*r[0];
      ctx.fillRect(x*w,mid-height,1.2,height*2);
    }
    ctx.globalAlpha=1;
  }
  function resize(){
    const dpr=Math.min(2,devicePixelRatio);
    w=canvas.clientWidth;h=canvas.clientHeight;
    canvas.width=w*dpr;canvas.height=h*dpr;
    ctx.setTransform(dpr,0,0,dpr,0,0);
    if(w&&h)draw(phase);
  }
  function tick(now){
    if(now-last>=40){
      phase+=Math.min(.08,(now-last)/1000);
      bend+=(target-bend)*.12;
      draw(phase);last=now;
    }
    frame=requestAnimationFrame(tick);
  }
  function sync(){
    cancelAnimationFrame(frame);
    if(!paused&&visible&&!document.hidden)frame=requestAnimationFrame(tick);
    const text=paused?'Play animation':'Pause animation';
    toggle.setAttribute('aria-label',text);toggle.title=text;
    setIcon(toggle.firstElementChild,paused?'Play':'Pause');
  }
  canvas.onpointermove=e=>{
    if(e.pointerType==='touch')return;
    hover=e.offsetX/w;target=(e.offsetY/h-.5)*.28;
  };
  canvas.onpointerleave=()=>{target=0;};
  toggle.onclick=()=>{paused=!paused;sync();};
  reduce.onchange=()=>{paused=reduce.matches;sync();};
  document.addEventListener('visibilitychange',sync);
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();}).observe(canvas);
  resize();sync();
})();
