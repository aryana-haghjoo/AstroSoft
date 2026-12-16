# AstroSoft

**Course materials for AstroSoft (Physics 261, UC Riverside, Winter 2027): a GitHub crash course, good research code habits, and two sessions on AI in Astronomy.**

🌐 **Website:** https://aryana-haghjoo.github.io/AstroSoft/

AstroSoft is a graduate course on software for astronomers, taught by Prof. Bahram Mobasher. This repository holds these parts of it, written to be self-sufficient so future cohorts can work through them on their own:

| Part | When | What you get |
|:--|:--|:--|
| **1. GitHub crash course** | Week 1 | A ~25-minute live session and a complete [self-paced guide](https://aryana-haghjoo.github.io/AstroSoft/github-crash-course/): Git and GitHub from zero, Python setup, notebooks in Colab, collaboration, cheat sheet, troubleshooting. [Slides](https://docs.google.com/presentation/d/1BRvyw60nJCLKifUJ-Kf11llh-t7NYnIAtRw3L-J3Azw/edit?usp=sharing) |
| **Good research code habits** | Any time | A self-paced [guide](https://aryana-haghjoo.github.io/AstroSoft/research-code/) to research code others can rerun: layout, pinned environments, tests, reproducible figures, DOIs and citing software, AI coding assistants. |
| **2. AI in Astronomy** | Week 10 | Two 50-minute sessions (talk + hands-on notebook) on machine learning for astronomers, from Galaxy Zoo to foundation models. No ML background needed. |

## AI in Astronomy notebooks

| Session | Topic | Notebook | Slides |
|:--|:--|:--|:--|
| 1 | Why AI, and teaching a computer to classify (random forest on SDSS, CNN on Galaxy10) | [![Open in Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/aryana-haghjoo/AstroSoft/blob/main/ai-in-astronomy/notebooks/session1_classification.ipynb) | [Google Slides](https://docs.google.com/presentation/d/1WWbmMHMSK-tNMeF1p1M5KUZmJ0ObJ1SZHXRRV0llD3Y/edit?usp=sharing) |
| 2 | Identify, enhance, generate: super-resolution, anomaly detection and generation of spectra | [![Open in Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/aryana-haghjoo/AstroSoft/blob/main/ai-in-astronomy/notebooks/session2_identify_enhance_generate.ipynb) | [Google Slides](https://docs.google.com/presentation/d/1n1kq9obAvJWqE5WSC54MpdmMQfknO_zmvYP8aJY5c3Y/edit?usp=sharing) |

In Colab, choose **Runtime → Change runtime type → T4 GPU** before running. The [syllabus](https://aryana-haghjoo.github.io/AstroSoft/syllabus.html) ([PDF](syllabus.pdf)) has the full outline and [further reading](https://aryana-haghjoo.github.io/AstroSoft/ai-in-astronomy/further_reading.html).

## Running locally

```bash
git clone https://github.com/aryana-haghjoo/AstroSoft.git
cd AstroSoft
conda create -n astro-ai python=3.11 -y
conda activate astro-ai
pip install numpy pandas matplotlib scikit-learn h5py torch jupyterlab astroquery
jupyter lab ai-in-astronomy/notebooks/
```

New to Git or conda? Follow the [one-time setup](https://aryana-haghjoo.github.io/AstroSoft/github-crash-course/#setup) first.

## What's in this repository

```
├── index.md                  # website landing page
├── research-code/            # Good research code habits (self-paced)
├── github-crash-course/      # Part 1: the self-paced guide (index.md), slide export and deck builder
├── ai-in-astronomy/          # Part 2
│   ├── index.md              #   section page
│   ├── notebooks/            #   the two Colab notebooks
│   ├── slides/               #   web versions of the slides (HTML)
│   ├── slides-src/           #   Marp sources for the web slides
│   ├── slides-pptx/          #   PowerPoint exports of the Google Slides
│   └── further_reading.md
├── syllabus.md / syllabus.pdf
├── _layouts/, assets/        # website theme (Jekyll, GitHub Pages)
└── _config.yml
```

The website is built by GitHub Pages from `main`. To preview it locally: `gem install jekyll`, then `jekyll serve` and open http://localhost:4000/AstroSoft/.

## Credits

Materials by Aryana Haghjoo (UC Riverside). Course instructor: Prof. Bahram Mobasher. Data: SDSS DR16, Galaxy10 SDSS (Galaxy Zoo). Corrections and suggestions are welcome as issues or pull requests.
