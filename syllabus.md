---
title: Syllabus
---

# Syllabus

[Download as PDF](syllabus.pdf)

**Part of:** [Course name, quarter — fill in] (astronomy software for graduate students)  
**Instructor for this module:** Aryana Haghjoo  
**Format:** 2 × 50 minutes. Each session is a ~15–20 minute talk followed by a ~30 minute hands-on notebook.  
**Prerequisites:** Basic Python (NumPy, Matplotlib), which you already used for EAZY and Bagpipes. **No machine learning background is assumed.**

---

## What you will be able to do by the end

1. Explain *why* machine learning became necessary in astronomy, and what problems it is (and is not) good at.
2. Use the core vocabulary correctly: features, labels, training/validation/test sets, overfitting, loss, neural network, convolution, latent space.
3. Train and honestly evaluate a classifier on real survey data (scikit-learn), and a small convolutional neural network on galaxy images (PyTorch).
4. Recognise the main families of modern methods (classification, identification/anomaly detection, enhancement, generative and foundation models) when you meet them in papers.
5. Know where to go next: reviews, tutorials and courses.

---

## Before the first session (10 minutes, please do this in advance)

**Option A, recommended: Google Colab** (nothing to install).

1. Sign in to a Google account and go to <https://colab.research.google.com>.
2. Open the notebook for the session (File → Upload notebook, or the "Open in Colab" link we share).
3. Turn on the free GPU: **Runtime → Change runtime type → T4 GPU**. (Session 1 Part B and Session 2 run without it, but slower.)
4. Run the first cell. Everything else is already installed on Colab.

**Option B: your own laptop.**

```bash
conda create -n astro-ai python=3.11 -y
conda activate astro-ai
pip install numpy pandas matplotlib scikit-learn h5py torch jupyterlab astroquery
jupyter lab
```
(On Apple Silicon `torch` uses the `mps` GPU automatically; the notebooks detect it. The Session 1 image dataset is a 200 MB download, so do it on good Wi-Fi beforehand.)

---

## Session 1: Why AI, and teaching a computer to classify

**Talk (~18 min)**

- *Why now?* From photographic plates to Rubin: data volumes outgrow human eyes. Rubin is expected to deliver ~20 TB of raw images and up to 10 million alerts every night.
- *Galaxy Zoo (2007):* citizen science classified ~900,000 SDSS galaxies, with more than 50 million classifications from 150,000+ volunteers in its first year. It was a triumph, and it showed the limit: the next surveys are 100–1000× larger.
- *ML has a longer history than you think:* neural nets classified galaxy morphology in the early 1990s; deep CNNs trained on Galaxy Zoo labels won the 2014 Kaggle Galaxy Challenge (Dieleman et al. 2015).
- *ML in one picture:* data → features → model → prediction → loss → update. Supervised vs. unsupervised.
- *Doing it honestly:* train/validation/test splits, overfitting, class imbalance, confusion matrices, and "the model learned the wrong thing".
- *From features to pixels:* what a convolutional neural network (CNN) does, in pictures.

**Hands-on (~30 min): [`session1_classification.ipynb`](https://colab.research.google.com/github/aryana-haghjoo/ai-in-astronomy/blob/main/notebooks/session1_classification.ipynb)** (opens in Colab)

- Part A: classify ~100,000 SDSS objects as **star / galaxy / quasar** from their *ugriz* magnitudes with a random forest. Look at colour–colour diagrams, the confusion matrix, and what happens if we "cheat" with redshift.
- Part B: train a small CNN on **Galaxy10 SDSS** (21,785 Galaxy Zoo images, 10 morphology classes) and look at its mistakes.

**Take-home question:** Where in your own research is there a task you do by eye or by hand, over and over?

---

## Session 2: Beyond classification: finding, enhancing and generating

**Talk (~18 min)**

- *Identification:* finding rare things in huge haystacks (strong lenses, anomalies, "the weirdest SDSS galaxies"). Regression for physical parameters (e.g., lens parameters in seconds rather than weeks).
- *Enhancement:* denoising, deblending, deconvolution and super-resolution. When is "enhanced" data trustworthy?
- *Representation learning:* autoencoders compress spectra or images into a small *latent space*; distances in that space find similar and unusual objects.
- *Generative models:* VAEs, GANs, diffusion models; and simulation-based inference as an alternative to MCMC for SED/spectral fitting (connects to Bagpipes).
- *Foundation models:* one large model pretrained on many surveys, reused for many tasks (AstroCLIP, AION-1, Multimodal Universe). Promise and open questions.
- *Pitfalls:* domain shift (simulation → real data, survey A → survey B), uncertainty quantification, hallucinated features.
- *My research (2–3 min):* [Aryana: super-resolution of JWST / Roman spectra, Lyman-α].

**Hands-on (~30 min): [`session2_identify_enhance_generate.ipynb`](https://colab.research.google.com/github/aryana-haghjoo/ai-in-astronomy/blob/main/notebooks/session2_identify_enhance_generate.ipynb)** (opens in Colab)

- Build a toy galaxy-spectrum simulator (continuum + emission lines + redshift + noise), similar in spirit to what Bagpipes does with real physics.
- **Enhance:** train a 1D CNN that turns noisy, low-resolution spectra into clean, high-resolution ones, and see where it fails.
- **Identify:** train an autoencoder and use reconstruction error to flag anomalous spectra.
- **Generate:** sample brand-new spectra from the autoencoder's latent space (a mini-VAE).
- Optional: try the trained denoiser on a real SDSS spectrum.

---

## Assessment

[Aryana / advisor to decide; suggestion:] Completion of both notebooks, plus a one-paragraph answer to the take-home question that proposes one ML method (from either session) for a task in the student's own research, and says how they would test that it works.

## Further reading and practice

See [Further reading](further_reading.html).
