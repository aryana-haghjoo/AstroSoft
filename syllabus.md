---
title: Syllabus
---

# Syllabus

**GitHub crash course, research code habits and AI in Astronomy · Physics 261, Winter 2027** · [Download the syllabus as PDF](syllabus.pdf)

| **Course**                      | AstroSoft (Physics 261, Special Topics), UC Riverside                                                                                                                                                          |
|:--|:--
| **Course instructor**           | Prof. Bahram Mobasher                                                                                                                                                                                          |
| **Lecturer for these parts**    | Aryana Haghjoo                                                                                                                                                                                                 |
| **Part 1: GitHub crash course** | Week 1 (January 4–8, 2027; the day will be announced in class), about 25 minutes in class, plus a self-paced online guide                                                                                      |
| **Good research code habits**   | Self-paced section of the course website, to read at any time                                                                                                                                                  |
| **Part 2: AI in Astronomy**     | Wednesday, March 10 and Friday, March 12, 2027 (week 10; dates may change), 3:00–3:50 PM. Each session is a ~18-minute talk, then ~30 minutes of hands-on work in a Jupyter notebook |
| **Format**                      | In person                                                                                                                                                                                                      |
| **Course website**              | <https://aryana-haghjoo.github.io/AstroSoft/>                                                                                                                                                                  |

## Part 1 (week 1): GitHub crash course

<div class="btns"><a class="btn primary" href="{{ '/github-crash-course/' | relative_url }}">Self-paced guide</a> <a class="btn" href="https://docs.google.com/presentation/d/1BRvyw60nJCLKifUJ-Kf11llh-t7NYnIAtRw3L-J3Azw/edit?usp=sharing">Slides</a></div>

Version control is how researchers keep a history of their code, back it up, and share it. This short session assumes you already use Python and the terminal, but no experience with Git, so that everyone can use GitHub and run notebooks for the rest of the course. Everything is also written down in the online guide, so you can catch up or come back to it at any time.

### Before the session (about 20 minutes)

Follow the *One-time setup* section of the [guide](https://aryana-haghjoo.github.io/AstroSoft/github-crash-course/): create a GitHub account, install Git, tell Git your name and email, sign in from the terminal, and install Python with Miniforge. If anything fails, bring your laptop and we will fix it together.

### In class

- **Why version control:** history, backup, collaboration and reproducibility.

- **Git vs. GitHub,** and the four places your files live: working folder, staging area, local repository, GitHub.

- **The everyday loop:** `clone`, then `pull`, `status`, `add`, `commit`, `push`.

- **Notebooks:** opening any notebook on GitHub in Google Colab, and saving back to GitHub.

- **Working together:** branches, pull requests, forks; good habits (no secrets or large data in repositories).

- **Hands-on (15 minutes):** create a repository, clone it, commit and push a file, and open a notebook from it in Colab.

## Good research code habits (self-paced, any time)

<div class="btns"><a class="btn primary" href="{{ '/research-code/' | relative_url }}">Read the habits</a></div>

How to write research code that you, your collaborators and your referee can still run years later. The page covers project layout, pinned environments (conda or uv), readable code and docstrings, turning notebooks into a small installable package, simple tests, reproducible figures, DOIs and citing software and data, and using AI coding assistants responsibly. It ends with a checklist to go through before submitting a paper.

## Part 2 (week 10): AI in Astronomy

Modern surveys produce far more data than people can inspect, and machine learning (ML) is now part of everyday astronomy: classifying galaxies, finding rare objects, cleaning up noisy data, and speeding up inference. These two sessions take you from no ML background to training and critically evaluating your own models on real and simulated astronomical data.

**Prerequisites:** basic Python (NumPy, Matplotlib). **No machine learning background is assumed.**

### Learning goals

By the end of the two AI in Astronomy sessions you will be able to:

1.  Explain why machine learning became necessary in astronomy, and what it is (and is not) good at.

2.  Use the core vocabulary correctly: features, labels, training/validation/test sets, overfitting, loss, neural network, convolution, latent space.

3.  Train and honestly evaluate a classifier on real survey data (scikit-learn) and a small convolutional neural network on galaxy images (PyTorch).

4.  Recognise the main families of modern methods in papers: classification, identification and anomaly detection, enhancement, generative models, and foundation models.

5.  Know where to go next: reviews, tutorials and courses.

### Before the first session (about 10 minutes)

**Option A (recommended): Google Colab, nothing to install**

1.  Sign in to a Google account and open the Session 1 notebook from the link below or from the course website.

2.  In Colab, choose **Runtime → Change runtime type → T4 GPU**.

3.  Run the first cell. Everything else is already installed on Colab.

**Option B: your own laptop** (Python set up as in the [GitHub crash course guide](https://aryana-haghjoo.github.io/AstroSoft/github-crash-course/))

    conda create -n astro-ai python=3.11 -y
    conda activate astro-ai
    pip install numpy pandas matplotlib scikit-learn h5py torch jupyterlab astroquery
    jupyter lab

On Apple Silicon, PyTorch uses the built-in GPU automatically. The Session 1 image dataset is a 200 MB download, so fetch it on good Wi-Fi.

## Session 1 (Wed, March 10): Why AI, and teaching a computer to classify

<div class="btns"><a class="btn primary" href="https://colab.research.google.com/github/aryana-haghjoo/AstroSoft/blob/main/ai-in-astronomy/notebooks/session1_classification.ipynb">Open notebook in Colab</a> <a class="btn" href="https://docs.google.com/presentation/d/1WWbmMHMSK-tNMeF1p1M5KUZmJ0ObJ1SZHXRRV0llD3Y/edit?usp=sharing">Slides</a></div>

### Talk

- **Why now?** From photographic plates to the Rubin Observatory, which is expected to produce about 20 TB of raw images and up to 10 million alerts every night.

- **Galaxy Zoo (2007):** more than 150,000 volunteers made over 50 million classifications of ~900,000 SDSS galaxies in the first year, and created the labelled data that ML needed.

- **A longer history than you think:** neural networks classified galaxies in 1992; deep networks won the Galaxy Zoo Kaggle challenge in 2014–15.

- **ML in one picture:** features, labels, model, loss, training. Supervised vs. unsupervised learning.

- **Doing it honestly:** train/validation/test splits, overfitting, class imbalance, confusion matrices, data leakage.

- **From numbers to pixels:** what a convolutional neural network does.

### Hands-on

- **Part A:** classify ~100,000 SDSS objects as star, galaxy or quasar from their *ugriz* magnitudes with a random forest. Read a colour–colour diagram and a confusion matrix, and see what happens when the model is allowed to “cheat”.

- **Part B:** train a small CNN on Galaxy10 SDSS (21,785 Galaxy Zoo images in 10 morphology classes) and look at its mistakes.

## Session 2 (Fri, March 12): Identify, enhance, generate

<div class="btns"><a class="btn primary" href="https://colab.research.google.com/github/aryana-haghjoo/AstroSoft/blob/main/ai-in-astronomy/notebooks/session2_identify_enhance_generate.ipynb">Open notebook in Colab</a> <a class="btn" href="https://docs.google.com/presentation/d/1n1kq9obAvJWqE5WSC54MpdmMQfknO_zmvYP8aJY5c3Y/edit?usp=sharing">Slides</a></div>

### Talk

- **Identification:** finding rare objects (strong lenses, anomalies) and measuring parameters in milliseconds instead of hours.

- **Enhancement:** denoising, deblending and super-resolution of images and spectra, and when “enhanced” data can be trusted.

- **Representation learning:** autoencoders compress spectra into a few numbers (a latent space) where similar objects sit together.

- **Generative models and inference:** VAEs, GANs, diffusion models, and simulation-based inference as an alternative to MCMC for SED and spectral fitting.

- **Foundation models:** one large model pretrained on many surveys and reused for many tasks (AION-1, built on the Multimodal Universe dataset), with their open questions.

- **Pitfalls:** domain shift, out-of-distribution inputs, uncertainty, and hallucinated features.

### Hands-on

- Build a toy galaxy-spectrum simulator (a cartoon forward model).

- **Enhance:** train a 1D CNN that turns noisy, low-resolution spectra into clean, high-resolution ones, and watch it fail on an object unlike its training data.

- **Identify:** use an autoencoder’s reconstruction error to find hidden anomalous spectra.

- **Generate:** sample brand-new spectra from the latent space.

## Something to think about

Is there a task in your own research that you do by eye or by hand, over and over? Could you frame it as *features → label*, or as finding the unusual objects in a large sample? How would you test that an ML method really works for it?

## Further reading and practice

### Reviews (start here)

- Smith & Geach (2023), *Astronomia ex machina: a history, primer and outlook on neural networks in astronomy*, RSOS 10, 221454. [arXiv:2211.03796](https://arxiv.org/abs/2211.03796). **Best first read.**

- Baron (2019), *Machine Learning in Astronomy: a practical overview*. [arXiv:1904.07248](https://arxiv.org/abs/1904.07248)

- Huertas-Company & Lanusse (2023), *The Dawes Review 10: The impact of deep learning for the analysis of galaxy surveys*, PASA 40, e001. [arXiv:2210.01813](https://arxiv.org/abs/2210.01813)

- Zhao & Ting, *Foundation Models for Astrophysics*. [arXiv:2608.02573](https://arxiv.org/abs/2608.02573)

- Cranmer, Brehmer & Louppe (2020), *The frontier of simulation-based inference*, PNAS 117, 30055. [arXiv:1911.01429](https://arxiv.org/abs/1911.01429)

### Papers from the lectures

- Storrie-Lombardi, Lahav et al. (1992), MNRAS 259, 8P: neural networks classify galaxy morphology.

- Lintott et al. (2008), MNRAS 389, 1179: Galaxy Zoo. [arXiv:0804.4483](https://arxiv.org/abs/0804.4483)

- Dieleman, Willett & Dambre (2015), MNRAS 450, 1441: CNNs for galaxy morphology. [arXiv:1503.07077](https://arxiv.org/abs/1503.07077)

- Walmsley et al. (2022), MNRAS 509, 3966: Galaxy Zoo DECaLS. [arXiv:2102.08414](https://arxiv.org/abs/2102.08414)

- Baron & Poznanski (2017), MNRAS 465, 4530: the weirdest SDSS galaxies. [arXiv:1611.07526](https://arxiv.org/abs/1611.07526)

- Hezaveh, Perreault Levasseur & Marshall (2017), Nature 548, 555: fast lens modelling with CNNs. [arXiv:1708.08842](https://arxiv.org/abs/1708.08842)

- Schawinski et al. (2017), MNRAS 467, L110: GANs beyond the deconvolution limit. [arXiv:1702.00403](https://arxiv.org/abs/1702.00403)

- Portillo et al. (2020), AJ 160, 45: VAEs for SDSS spectra. [arXiv:2002.10464](https://arxiv.org/abs/2002.10464)

- Melchior et al. (2023), AJ 166, 74: autoencoding galaxy spectra (*spender*). [arXiv:2211.07890](https://arxiv.org/abs/2211.07890)

- Multimodal Universe Collaboration (2024), NeurIPS: 100 TB of ML-ready data. [arXiv:2412.02527](https://arxiv.org/abs/2412.02527)

- Parker et al. (2025), NeurIPS: AION-1. [arXiv:2510.17960](https://arxiv.org/abs/2510.17960)

### Books

- Acquaviva (2023), *Machine Learning for Physics and Astronomy*, Princeton University Press.

- Ivezić, Connolly, VanderPlas & Gray (2019, 2nd ed.), *Statistics, Data Mining, and Machine Learning in Astronomy*, Princeton University Press, with the [astroML](https://www.astroml.org) package.

### Courses, tutorials and tools

- [astroML](https://www.astroml.org) tutorials: classical ML on real astronomy data.

- [Zoobot](https://github.com/mwalmsley/zoobot): pretrained galaxy-morphology models you can fine-tune on your own images.

- [Multimodal Universe](https://github.com/MultimodalUniverse/MultimodalUniverse): ML-ready images, spectra and light curves from many surveys.

- [AION-1](https://github.com/PolymathicAI/AION) code and weights (`pip install polymathic-aion`); [spender](https://pypi.org/project/spender) spectrum autoencoder.

- General ML: [scikit-learn tutorials](https://scikit-learn.org/stable/tutorial/index.html), [PyTorch “Learn the Basics”](https://pytorch.org/tutorials/beginner/basics/intro.html), [3Blue1Brown’s neural network videos](https://www.3blue1brown.com/topics/neural-networks), [fast.ai Practical Deep Learning](https://course.fast.ai).

### Git and GitHub

- The course’s [GitHub crash course guide](https://aryana-haghjoo.github.io/AstroSoft/github-crash-course/), with a cheat sheet and troubleshooting, and the [Good research code habits]({{ '/research-code/' | relative_url }}) section of the website.

- [Software Carpentry: Version Control with Git](https://swcarpentry.github.io/git-novice/), a gentle half-day lesson.

- [GitHub Skills](https://skills.github.com): short interactive courses inside GitHub.

- Chacon & Straub, [*Pro Git*](https://git-scm.com/book) (free online book).
