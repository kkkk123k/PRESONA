'use strict';
const $ = selector => document.querySelector(selector);
const $$ = selector => Array.from(document.querySelectorAll(selector));
function setIcon(el, name) {
  const create = tag => document.createElementNS('http://www.w3.org/2000/svg', tag);
  const svg = create('svg');
  for (const [attr, val] of Object.entries({viewBox:'0 0 24 24', fill:'none', stroke:'currentColor',
    'stroke-width':1.8,'stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':true})) svg.setAttribute(attr,val);
  for (const [type, attrs] of icons[name]) {
    const node = create(type);
    for (const [key, val] of Object.entries(attrs)) if (key !== 'key') node.setAttribute(key,val);
    svg.append(node);
  }
  el.dataset.icon = name;
  el.replaceChildren(svg);
}
$$('[data-icon]').forEach(el => setIcon(el,el.dataset.icon));

const menu = $('#menu');
function showMenu(open) {
  menu.setAttribute('aria-expanded',open);
  setIcon(menu.firstElementChild,open?'X':'Menu');
  $('#links').classList.toggle('open',open);
}
menu.onclick = () => showMenu(menu.getAttribute('aria-expanded') === 'false');
document.addEventListener('click', e => {
  if (!e.composedPath().includes(menu) && $('#links').classList.contains('open')) showMenu(false);
});
document.addEventListener('keydown',e=>{
  if (e.key==='Escape' && $('#links').classList.contains('open')) {showMenu(false);menu.focus();}
});
const anchors = $$('nav a');
const sections = anchors.map(link=>$(link.hash));
function markSection() {
  let index = sections.findLastIndex(s=>s.getBoundingClientRect().top<=125);
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight-3) index=sections.length-1;
  anchors.forEach((link,i) => {
    if (i===index) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll',markSection,{passive:true});
markSection();

const modal = $('dialog'), enlarged = $('.viewer img');
let zoom = 1;
function magnify(step) {
  zoom = Math.max(1,Math.min(5,zoom+step));
  enlarged.style.width = zoom*100+'%';
  $('.tools button').disabled = zoom===1;
  $('.tools button:nth-child(2)').disabled = zoom===5;
}
$$('.zoom').forEach(button => button.onclick = () => {
  const preview = button.querySelector('img');
  enlarged.src=preview.src;
  enlarged.alt=preview.alt;
  zoom=1;
  magnify(0);
  modal.showModal();
  $('.viewer').scrollTo(0,0);
});
$('.tools button').onclick=()=>magnify(-1);
$('.tools button:nth-child(2)').onclick=()=>magnify(1);
$('.tools button:last-child').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal) modal.close();};

const example=$('#example'), controls=$$('.choices button');
const explanations=[
  'A slight delay before the next note gives the phrase room to breathe.',
  'A stronger attack brings an accented note forward in the phrase.',
  'Longer notes narrow the gaps between keystrokes and create a more connected line.',
  'With the sustain pedal down, each note continues to ring after the key is released.'
];
let selected=0;
function drawExample(){
  const w=example.clientWidth, h=example.clientHeight, scale=Math.min(devicePixelRatio,2);
  example.width=w*scale;example.height=h*scale;
  const c=example.getContext('2d');c.scale(scale,scale);
  const unit=(w-12)/8;
  for(let i=0;i<8;i++){
    const x=i*unit+4,y=[69,56,48,33,39,60,50,65][i];
    c.fillStyle='#deebe5';c.fillRect(x,18,1,76);
    let dx=selected===0?[0,.08,.1,.44,.51,.29,.16,.08][i]*unit:0;
    let height=selected===1?[4,6,9,17,13,9,7,4][i]:7;
    let width=unit*(selected===2?1.01:.57);
    if(selected===3){
      const fade=c.createLinearGradient(x,y,w,y);
      fade.addColorStop(0,'#cc7048');fade.addColorStop(1,'#cc704800');
      c.fillStyle=fade;c.fillRect(x,y,width+Math.max(w-x-width,0),4);
    }
    c.fillStyle='#196857';c.beginPath();c.roundRect(x+dx,y-height/2,width,height,2);c.fill();
  }
}
controls.forEach((b,i)=>b.onclick=()=>{
  selected=i;
  controls.forEach(item=>item.setAttribute('aria-pressed',item===b));
  $('#explain').textContent=explanations[i];
  drawExample();
});
new ResizeObserver(drawExample).observe(example);

// Use the printed table for the chart so that the two views cannot drift apart.
const plot=$('#plot');
function tick(text,cls,axis,percent){
  const label=document.createElement('span');
  label.textContent=text;label.className=cls;
  label.style[axis]=percent+'%';plot.append(label);
}
for(let i=0;i<=6;i++) tick((i/10).toFixed(1),'xtick','left',i*100/6.5);
for(let i=0;i<=5;i++) tick((.42+i*.01).toFixed(2),'ytick','bottom',(i+1)*100/6);
const descriptions=[
  'The full model preserved the Stage I controls most closely of the four configurations.',
  'Combining the two stages produced the lowest scores on both measures.',
  'Removing the preservation objective gave the highest audio realism score, but the performance departed further from the intended phrasing.',
  'With fewer controls, both scores fell below those of the full model.'
];
const variants=$$('#trade-off tbody tr').map((row,i)=>{
  const [name,,audio,control]=Array.from(row.cells,cell=>cell.textContent);
  const dot=document.createElement('button'), label=document.createElement('button');
  dot.className='dot';label.textContent=name;
  dot.style.left=Number(control)*100/.65+'%';
  dot.style.bottom=(Number(audio)-.41)*100/.06+'%';
  const info='Audio realism: '+audio+' · Control preservation: '+control;
  dot.setAttribute('aria-label',name+'. '+info);
  dot.title=name+' · '+info;
  for(const el of [dot,label]){
    el.style.setProperty('--dot',['#146457','#63788e','#c56035','#927037'][i]);
    el.onclick=()=>select(i);
    el.onpointermove=e=>{if(e.pointerType==='mouse' && el.getAttribute('aria-pressed')!=='true')select(i);};
    el.onfocus=()=>select(i);
  }
  plot.append(dot);$('#variants').append(label);
  return {dot,label,info};
});
function select(index) {
  const {dot,info}=variants[index];
  const guides=$('.guides');
  guides.style.width=dot.style.left;
  guides.style.height=dot.style.bottom;
  guides.style.setProperty('--dot',dot.style.getPropertyValue('--dot'));
  variants.forEach(({dot,label},i)=>{
    dot.setAttribute('aria-pressed',i===index);
    label.setAttribute('aria-pressed',i===index);
  });
  const data=document.createElement('strong');
  data.textContent=info;
  $('#reading').replaceChildren(data,document.createElement('br'),descriptions[index]);
}
select(0);

let revert;
$('#copy').onclick=async()=>{
  const code=$('pre code'), feedback=$('#copy span');
  try{
    if(!navigator.clipboard) throw new Error('Clipboard unavailable');
    await navigator.clipboard.writeText(code.textContent);
    feedback.textContent='Copied';
    setIcon($('#copy i'),'Check');
  }catch{
    const range=document.createRange();
    range.selectNodeContents(code);
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);
    feedback.textContent=document.execCommand('copy')?'Copied':'Text selected';
  }
  clearTimeout(revert);
  revert=setTimeout(()=>{feedback.textContent='Copy BibTeX';setIcon($('#copy i'),'Copy');},2200);
};
