---
marp: true
theme: default
paginate: true
style: |
  @import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,700;1,400&family=Playfair+Display:wght@700&display=swap');
  section { background: #0a0e24 url('https://raw.githubusercontent.com/aryana-haghjoo/ai-in-astronomy/main/assets/bg_content2.png') center/cover; color: #e8ecf4; font-family: Lora, Georgia, serif; }
  h1, h2, h3 { font-family: 'Playfair Display', Georgia, serif; color: #fff; }
  a { color: #6fd3d3; } strong { color: #fff; } code { background: rgba(255,255,255,.08); color: #e8ecf4; }
  table th, table td { background: transparent !important; color: #e8ecf4; border-color: #2a3a6e; }
  section::after { color: #a3aec2; }
title: "AI in Astronomy, Session 2: Identify, enhance, generate"
---

<!--
HOW TO USE: same as Session 1. Marp Markdown; HTML comments are speaker notes; [IMAGE: ...] marks figures to add.
Export: `npx @marp-team/marp-cli slides_session2.md --pptx` (or --pdf).
Timing target: ~18 minutes, 14 content slides.
-->

# AI in Astronomy
## Session 2: Identify, enhance, generate (and foundation models)

Aryana Haghjoo
AstroSoft (Physics 261), Winter 2027

<!--
~20 s. "Last time: classification. A model learns features → label. Today: three other jobs ML does, which are where most of the current research action is, and then the newest thing: foundation models."
-->

---

## Recap in one slide

- ML = fit a **very flexible function** to examples, then test on **unseen** data
- Random forest on tables; **CNN** on images (learns its own features)
- Pitfalls: **overfitting**, **data leakage**, **class imbalance / noisy labels**

**Today:**
1. **Identify**: find rare or unusual objects; measure parameters
2. **Enhance**: denoise, deblend, super-resolve
3. **Generate**: learn the distribution of data, sample from it
4. **Foundation models**: one model, many tasks

<!--
~1 min. Quick poll: "Who tried the 'Try it' cells? What did you find with the redshift leakage?"
-->

---

## Identify (1): finding needles in haystacks

[IMAGE: a mosaic of strong-lens candidates, e.g., from a CNN lens search]

- **Strong lenses:** ~1 in 10⁴ massive galaxies; Euclid/Rubin expect ~10⁵ lenses among billions of galaxies
  [GUESS: check the expected number for the survey you quote]
- Train a CNN on **simulated** lenses → scan the survey → humans inspect the top candidates
- Same recipe for supernovae in Rubin alerts, fast radio bursts, exoplanet transits

<!--
~1.5 min. This is classification with an extreme class imbalance: the cost of a false positive (human inspection time) vs. a missed lens. Mention that training sets are often simulations → domain shift (theme for today).
-->

---

## Identify (2): anomaly detection, without labels

- What if you don't know what you're looking for?
- **Unsupervised:** learn what "normal" looks like, flag what doesn't fit
- Baron & Poznanski (2017), *The weirdest SDSS galaxies*: unsupervised random forest over >2 million SDSS galaxy spectra → the 400 highest-scoring oddities inspected by eye

> ML narrows 10⁶ objects to 10²; humans do the science on the 10².

<!--
~1 min. We'll do exactly this in the notebook with an autoencoder: reconstruction error as "weirdness score".
Verified from the abstract (arXiv:1611.07526): "more than two million galaxy spectra", top 400 examined.
-->

---

## Identify (3): regression, measuring parameters fast

[IMAGE: Hezaveh et al. 2017 figure: lens image → predicted Einstein radius etc.]

- Hezaveh, Perreault Levasseur & Marshall (2017, *Nature*): CNNs estimate strong-lens parameters **~10 million times faster** than traditional maximum-likelihood modelling
- Same idea: photometric redshifts, stellar parameters from spectra, SED properties
- **Trade-off:** fast and amortised, but you must check calibration and uncertainties

<!--
~1.5 min. Contrast with traditional fitting: an MCMC or nested-sampling fit to one galaxy takes minutes. A trained network gives an answer in milliseconds for millions of galaxies. But: is the posterior right? → simulation-based inference later.
Abstract (verified): "about ten million times faster: 100 systems in approximately 1s on a single graphics processing unit." 
-->

---

## Enhance: making data better than the instrument?

[IMAGE: Schawinski et al. 2017 figure: degraded galaxy image → GAN recovery → original]

- **Denoising**, **deblending** overlapping galaxies, **deconvolution / super-resolution**
- Schawinski et al. (2017): a GAN recovers galaxy features in degraded SDSS images "beyond the deconvolution limit"
- **Spectra:** low-resolution / low-S/N → high-resolution / high-S/N (my own research, next slides)

**The big question:** is "enhanced" information *measured* or *imagined*?

<!--
~1.5 min. Key concept: the network adds a learned PRIOR. It's like a very informed Bayesian prior: it helps hugely when the prior is right and silently misleads when it's wrong.
-->

---

## My research: super-resolving spectra

[Aryana: 2–3 slides here]
- The problem: e.g., JWST/NIRSpec prism or Roman grism spectra are low-resolution; key lines (Lyman-α, ...) are blended or unresolved
- The approach: [your architecture, training data (simulations? paired observations?)]
- A result figure
- What could go wrong, and how you test for it

<!--
~3 min. Personal research slides are the most engaging part of the talk; keep them concrete: one problem, one figure, one caveat. Fill in from your own work. I've left this as a placeholder on purpose.
-->

---

## Learning a compact description: the latent space

[IMAGE: autoencoder diagram: spectrum (1000s of pixels) → encoder → 8 numbers → decoder → reconstructed spectrum]

- **Autoencoder:** squeeze data through a bottleneck, then rebuild it
- The bottleneck = **latent space**: a few numbers that summarise the object
- Similar objects → nearby points; weird objects → poorly reconstructed
- Examples: VAEs on SDSS spectra (Portillo et al. 2020), *spender* (Melchior et al. 2023)

<!--
~1.5 min. Analogy: PCA, which many of them know. An autoencoder is non-linear PCA.
In the notebook, the latent space rediscovers redshift and age without being told.
-->

---

## Generate: learning the distribution of data

[IMAGE: three-panel cartoon: VAE (decode a random latent point), GAN (generator vs. discriminator), diffusion (noise → image step by step)]

- **VAE:** sample a random latent point → decode
- **GAN:** a generator tries to fool a discriminator
- **Diffusion models:** learn to remove noise step by step (what powers modern image generators)
- Uses: fast **emulators** of simulations, mock catalogues, data augmentation, priors for inverse problems

<!--
~1.5 min. Don't go deep into any one. The unifying idea: learn p(data), then sample from it.
-->

---

## Generative models for inference

- Traditional: write down a likelihood, then run MCMC or a χ² fit for each object
- **Simulation-based inference (SBI):** simulate many (parameters, data) pairs → train a network to output the **posterior** directly
- Works when the likelihood is intractable; inference becomes ~instant once trained ("amortised")
- Cranmer, Brehmer & Louppe (2020), *The frontier of simulation-based inference*

<!--
~1 min. This is where physical modelling meets ML most directly. Several groups now train neural posterior estimators on simulated spectra and SEDs [GUESS: name specific papers if you want, e.g. SBI for SED fitting; I didn't add citations here].
-->

---

## Foundation models

[IMAGE: diagram: many surveys (images, spectra, light curves) → one big pretrained model → many small downstream tasks]

- Pretrain **once** on huge, diverse, mostly **unlabelled** data; reuse for many tasks
- **AION-1** (Parker et al. 2025): 39 data modalities from 5 surveys (Legacy Survey, HSC, SDSS, DESI, Gaia), >200 million objects
- **Multimodal Universe** (2024): ~100 TB of ML-ready open data

<!--
~1.5 min. The analogy everyone knows: large language models. Pretrained on everything, then adapted. Astronomy's version learns a shared representation of galaxies across instruments.
-->

---

## ...and healthy scepticism

- Do they **transfer** to new instruments (JWST, Roman) or only to surveys like their training data?
- Many "foundation models" haven't yet beaten simple, well-tuned baselines on real science tasks (see Zhao & Ting, *Foundation Models for Astrophysics*)
- Uncertainties, interpretability, and the **sim-to-real gap** remain open problems

> Good thesis topics live here.

<!--
~1 min. Balanced message: exciting, real, but young. Encourage critical reading.
-->

---

## Pitfalls that cut across everything

- **Domain shift:** trained on simulations / survey A, applied to real data / survey B
- **Out-of-distribution inputs:** the model answers confidently anyway
- **Uncertainty:** a point estimate is not a posterior
- **Hallucination:** enhancement and generation produce plausible, not necessarily true, features

**Always:** test on data like your target, compare to a simple baseline, inspect failures by eye.

<!--
~1 min. In the notebook they'll feed a Lyman-α emitter to a denoiser trained on low-z galaxies, and watch it fail.
-->

---

## Hands-on (30 min)

**Notebook:** `session2_identify_enhance_generate.ipynb` (Colab, T4 GPU)

1. Build a toy galaxy-spectrum simulator (a cartoon forward model)
2. **Enhance:** a 1D CNN for denoising + super-resolution, and an out-of-distribution failure
3. **Identify:** a VAE flags anomalous spectra (AGN, stars, Lyα emitters, glitches)
4. **Generate:** sample new spectra, morph one galaxy into another
5. *Optional:* the enhancer on a real SDSS spectrum

**Before you leave:** see the further reading page on the course website.

<!--
At ~45 min, show the anomaly-detection results on screen: which anomaly types were easy (Lyα emitters, AGN) and which were hard (glitches, some stars). Close with the take-home question from Session 1, now with more tools.
-->
