# Between Touch and Resonance

**Factorised Liveness Modelling for Controllable Piano Performance Generation**<br>
ACM Multimedia 2026 · Rio de Janeiro, Brazil

Kaichen Wang<sup>1,2,3</sup>, Lin Shen<sup>1</sup>, Chenkun Sun<sup>1</sup>, Jishang Chen<sup>2</sup>, Kun Qian<sup>1,✉</sup>, Bin Hu<sup>1,2,✉</sup>, Augusto Sarti<sup>3</sup> and Björn Schuller<sup>4</sup>

<sup>1</sup> Beijing Institute of Technology · <sup>2</sup> Central Conservatory of Music<br>
<sup>3</sup> Politecnico di Milano · <sup>4</sup> Technische Universität München<br>
<sup>✉</sup> Corresponding authors

[ACM Digital Library](https://doi.org/10.1145/3767308.3836442) · [Paper](assets/papers/paper.pdf) · [Paper with appendices](assets/papers/extended.pdf) · [Video demo](assets/video/demo.mp4) · [BibTeX](citation.bib)

## What makes a piano performance sound live?

A pianist delays the last note of a phrase. With the sustain pedal down, the preceding chord may still be ringing when the note arrives. With the pedal up, the same delay can leave a moment of silence.

This connection between a pianist’s choices and the sound we hear motivates **PRESONA**. We use piano generation to study how closely a system can match the sound of a live recording while retaining the intended phrasing.

## How PRESONA works

We model performance and sound in two stages, using the same musical phrase throughout.

1. **Expressive performance.** PRESONA generates a MIDI phrase from style labels and musical context. Four controls shape the performance: timing and rubato, dynamics, articulation and pedalling.
2. **Audio-guided refinement.** PRESONA renders several variations of the phrase. A reward model assesses how natural the performance sounds and how closely its acoustic features resemble those of recorded piano. The selection process also penalises departures from the expressive choices made in Stage I.

[View the full architecture (PDF)](assets/figures/architecture.pdf)

## Listen to the same phrase three ways

[![PRESONA piano studio showing the performance controls and piano roll](assets/video/poster.jpg)](assets/video/demo.mp4)

The [video demonstration (1 min 55 s)](assets/video/demo.mp4) compares the **Mechanical** baseline, the expressive **Render** and the **Final** audio. Listen for the spacing between notes, the accents along the melodic line and the way earlier notes linger as the phrase comes to a close.

## Findings

In a blind study with 14 listeners, the final output was preferred in 152 of 168 judgements against the mechanical baseline (90.48%) and 130 of 168 against the Stage I rendering (77.38%). These counts combine judgements of naturalness, resemblance to live performance and overall preference.

The experiments also revealed a trade-off. Removing the control preservation objective raised the audio realism score from **0.448 to 0.465**, while the control preservation score fell from **0.592 to 0.193**. In a separate listening task, changes in dynamics and articulation were easier to identify than changes in rubato and pedalling.

## Citation

Kaichen Wang et al. (2026). *Between Touch and Resonance: Factorised Liveness Modelling for Controllable Piano Performance Generation*. Proceedings of the 34th ACM International Conference on Multimedia. [DOI: 10.1145/3767308.3836442](https://doi.org/10.1145/3767308.3836442) · [Download BibTeX](citation.bib)

## Credits and licensing

Paper and figures © 2026 Kaichen Wang et al., licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The web edition reproduces the figures and reformats the tables. The PDF copies omit contact details and document metadata. The paper licence does not cover the demonstration video. Icons by [Lucide](https://lucide.dev/) are distributed under their [licence](assets/lucide-LICENSE.txt).
