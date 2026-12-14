# PRESONA · ACM Multimedia 2026

**Between Touch and Resonance: Factorised Liveness Modelling for Controllable Piano Performance Generation**

Kaichen Wang, Lin Shen, Chenkun Sun, Jishang Chen, Kun Qian, Bin Hu, Augusto Sarti and Björn Schuller.

[ACM paper](https://doi.org/10.1145/3767308.3836442) · [PDF](assets/papers/paper.pdf) · [Extended PDF](assets/papers/extended.pdf) · [BibTeX](citation.bib)

## Preview and deploy

Open `index.html` in a browser. The site uses relative URLs, with no build, external scripts, inference server or analytics. The demonstration shows three renditions of the same phrase. The reported scores refer to the paper.

To deploy on GitHub Pages, use a dedicated repository. Place the contents of this folder at its root, commit them to the main branch and choose **Settings → Pages → Deploy from a branch → main → / (root)**. Do not include the parent project, model weights or private files. Confirm permission to publish the recording and its soundtrack before making the repository public.

## Files

- `index.html`: paper details and results. The tables follow Tables 1–4 of the extended PDF. The trade-off plot reads its coordinates directly from the ablation table.
- `style.css`: desktop and mobile layouts.
- `art.js`: silent, illustrative canvas animation. It does not plot experimental data.
- `page.js`: navigation, controls, figure viewer, trade-off plot and citation copy.
- `assets/figures/`: paper figures in their original PDF format and PNG previews.
- `assets/video/`: web copy of the prototype recording and its poster frame.
- `citation.bib`: downloadable citation. Keep the embedded citation in the HTML in sync.

## Attribution

The paper and figures are © 2026 Kaichen Wang et al., [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The PDF copies omit email addresses and document metadata. The previews are rasterised from the authors’ figure files; the tables are reformatted for the web. The video is separate from the paper licence. Selected [Lucide](https://lucide.dev/) icons are distributed with their [licence](assets/lucide-LICENSE.txt).
