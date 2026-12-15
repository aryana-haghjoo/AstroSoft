---
title: Further reading
---

# Further Reading and Practice: AI in Astronomy

All links checked December 2026. ⭐ = best starting point if you read only one thing in that section.

## 1. Reviews and overviews (start here)

- ⭐ **Smith, M. J. & Geach, J. E. (2023).** *Astronomia ex machina: a history, primer and outlook on neural networks in astronomy.* Royal Society Open Science, 10, 221454. [arXiv:2211.03796](https://arxiv.org/abs/2211.03796). Very readable history from the 1980s to foundation models. Matches the arc of these two sessions.
- **Baron, D. (2019).** *Machine Learning in Astronomy: a practical overview.* [arXiv:1904.07248](https://arxiv.org/abs/1904.07248). A hands-on guide to classical ML (random forests, PCA, clustering, anomaly detection) for astronomers.
- **Huertas-Company, M. & Lanusse, F. (2023).** *The Dawes Review 10: The impact of deep learning for the analysis of galaxy surveys.* PASA, 40, e001. [arXiv:2210.01813](https://arxiv.org/abs/2210.01813). The most complete review of deep learning for galaxies, with a critical look at what has actually delivered science.
- **Zhao, X. & Ting, Y.-S.** *Foundation Models for Astrophysics* (book chapter / review). [arXiv:2608.02573](https://arxiv.org/abs/2608.02573). Recent and critical: what counts as a foundation model, and what evidence we should demand.
- **Cranmer, K., Brehmer, J. & Louppe, G. (2020).** *The frontier of simulation-based inference.* PNAS, 117, 30055. [arXiv:1911.01429](https://arxiv.org/abs/1911.01429). If you fit SEDs or spectra with Bagpipes-style forward models, this is how ML is changing inference.

## 2. Key papers mentioned in the lectures

**History and classification (Session 1)**
- Storrie-Lombardi, M. C., Lahav, O. et al. (1992). *Morphological classification of galaxies by artificial neural networks.* MNRAS, 259, 8P. One of the first neural-net galaxy classifiers.
- Lintott, C. J. et al. (2008). *Galaxy Zoo: morphologies derived from visual inspection of galaxies from the Sloan Digital Sky Survey.* MNRAS, 389, 1179. [arXiv:0804.4483](https://arxiv.org/abs/0804.4483)
- Dieleman, S., Willett, K. W. & Dambre, J. (2015). *Rotation-invariant convolutional neural networks for galaxy morphology prediction.* MNRAS, 450, 1441. [arXiv:1503.07077](https://arxiv.org/abs/1503.07077). Winner of the Kaggle Galaxy Zoo challenge.
- Walmsley, M. et al. (2022). *Galaxy Zoo DECaLS: detailed visual morphology measurements from volunteers and deep learning for 314,000 galaxies.* MNRAS, 509, 3966. [arXiv:2102.08414](https://arxiv.org/abs/2102.08414)

**Identification, enhancement, generative and foundation models (Session 2)**
- Baron, D. & Poznanski, D. (2017). *The weirdest SDSS galaxies: results from an outlier detection algorithm.* MNRAS, 465, 4530. [arXiv:1611.07526](https://arxiv.org/abs/1611.07526)
- Hezaveh, Y. D., Perreault Levasseur, L. & Marshall, P. J. (2017). *Fast automated analysis of strong gravitational lenses with convolutional neural networks.* Nature, 548, 555. [arXiv:1708.08842](https://arxiv.org/abs/1708.08842)
- Schawinski, K. et al. (2017). *Generative adversarial networks recover features in astrophysical images of galaxies beyond the deconvolution limit.* MNRAS, 467, L110. [arXiv:1702.00403](https://arxiv.org/abs/1702.00403)
- Portillo, S. K. N. et al. (2020). *Dimensionality reduction of SDSS spectra with variational autoencoders.* AJ, 160, 45. [arXiv:2002.10464](https://arxiv.org/abs/2002.10464)
- Melchior, P. et al. (2023). *Autoencoding galaxy spectra I: architecture* ("spender"). AJ, 166, 74. [arXiv:2211.07890](https://arxiv.org/abs/2211.07890)
- Parker, L. et al. (2024). *AstroCLIP: a cross-modal foundation model for galaxies.* MNRAS, 531, 4990. [arXiv:2310.03024](https://arxiv.org/abs/2310.03024)
- The Multimodal Universe Collaboration (2024). *The Multimodal Universe: enabling large-scale machine learning with 100 TB of astronomical scientific data.* NeurIPS Datasets & Benchmarks. [arXiv:2412.02527](https://arxiv.org/abs/2412.02527)
- Parker, L. et al. (2025). *AION-1: omnimodal foundation model for astronomical sciences.* NeurIPS 2025. [arXiv:2510.17960](https://arxiv.org/abs/2510.17960)
- [Aryana: add your own spectral super-resolution / Lyman-α paper(s) here.]

## 3. Books

- **Acquaviva, V. (2023).** *Machine Learning for Physics and Astronomy.* Princeton University Press. Written for physicists with no ML background; Python examples throughout.
- **Ivezić, Ž., Connolly, A. J., VanderPlas, J. T. & Gray, A. (2019, 2nd ed.).** *Statistics, Data Mining, and Machine Learning in Astronomy.* Princeton University Press. The classic reference, with the companion [astroML](https://www.astroml.org) Python package.

## 4. Tutorials, courses and practice

- ⭐ **CosmicAI Graduate Certificate in AI and Machine Learning with an Astrophysics-AI Badge** (NSF-Simons AI Institute for Cosmic Origins / UT Austin). Online, 4 courses / 12 credits; applications for Fall 2027 close April 15, 2027. [Announcement](https://cosmicai.org/events/applications-open-graduate-certificate-in-ai-and-machine-learning-with-an-astrophysics-ai-badge-nmj79) · [Curriculum](https://cosmicai.org/graduatecertificate)
- **astroML** examples and tutorials: <https://www.astroml.org>. Classical ML on real astronomy data.
- **Zoobot** (Walmsley et al. 2023, JOSS): pretrained galaxy-morphology models you can fine-tune on your own images in an afternoon. [GitHub](https://github.com/mwalmsley/zoobot) · [paper](https://joss.theoj.org/papers/10.21105/joss.05312)
- **Galaxy10 datasets** (used in Session 1): [SDSS version](https://astronn.readthedocs.io/en/latest/galaxy10sdss.html) and the higher-quality [DECaLS version](https://astronn.readthedocs.io/en/latest/galaxy10.html) (17,736 256×256 images).
- **Multimodal Universe** data on Hugging Face: ML-ready images, spectra and light curves from many surveys. [GitHub](https://github.com/MultimodalUniverse/MultimodalUniverse)
- **AstroCLIP code and weights:** <https://github.com/PolymathicAI/AstroCLIP>
- **spender** (spectrum autoencoder): `pip install spender`, [PyPI](https://pypi.org/project/spender)
- **General ML foundations (not astronomy-specific, but excellent):**
  - [scikit-learn tutorials](https://scikit-learn.org/stable/tutorial/index.html)
  - [PyTorch "Learn the Basics"](https://pytorch.org/tutorials/beginner/basics/intro.html)
  - [3Blue1Brown, *Neural Networks* video series](https://www.3blue1brown.com/topics/neural-networks): the best visual intuition for what training does.
  - [fast.ai *Practical Deep Learning for Coders*](https://course.fast.ai): free, top-down, code-first.
- [Aryana: add your local ML group, summer schools (e.g., [guess] LSST DA Data Science Fellowship, ML summer schools), or your own lab's tutorials here.]
