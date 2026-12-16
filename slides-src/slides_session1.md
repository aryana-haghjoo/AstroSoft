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
title: "AI in Astronomy, Session 1: Why AI, and teaching a computer to classify"
---

<!--
HOW TO USE THIS FILE
This is a Marp slide deck: plain Markdown, one slide per "---".
- View/present: install the "Marp for VS Code" extension and click the preview icon, or run
  `npx @marp-team/marp-cli slides_session1.md --pptx` to get a PowerPoint (speaker notes included),
  or `--pdf` for a PDF.
- The HTML comments under each slide are SPEAKER NOTES (shown in presenter view, not on the slide).
- [IMAGE: ...] marks a figure you should drop in. Suggested sources are given in the notes.
Timing target: ~18 minutes, 15 content slides.
-->

# AI in Astronomy
## Session 1: Why AI, and teaching a computer to classify

Aryana Haghjoo
AstroSoft (Physics 261), Winter 2027

<!--
~30 s. Introduce yourself briefly: grad student, work on ML for spectra.
Set expectations: "Two sessions. Today: why astronomers started using ML, the core ideas, and you'll train two classifiers yourselves. Next time: what else ML does beyond classification, up to foundation models. No ML background needed. If you've ever fit a model to data, you already know the hard part."
-->

---

## Plan for today

1. Why astronomy needed machine learning (~5 min)
2. ML in one picture: the core vocabulary (~6 min)
3. Doing it honestly: evaluation and pitfalls (~4 min)
4. From numbers to pixels: convolutional neural networks (~3 min)
5. **Hands-on:** classify stars, galaxies, quasars, then galaxy morphologies (~30 min)

<!--
~20 s. Make sure everyone has the notebook open in Colab and the first cell running while you talk (the image download takes a minute). Say this explicitly now: "Please open the notebook and run the first two cells now, they download data in the background."
-->

---

## The data problem

| Survey | Era | Scale |
|---|---|---|
| Photographic plates (e.g., Hubble's classification) | 1920s–1990s | thousands of galaxies, by eye |
| SDSS | 2000– | ~1 million galaxy spectra, ~10⁸ objects imaged [check exact DR numbers] |
| Euclid, Roman, DESI | 2020s | billions of galaxies, tens of millions of spectra |
| **Rubin / LSST** | 2025– | **~20 TB of raw images per night, up to 10 million alerts per night**, ~60 PB raw by the end |

**No human team can look at all of this.**

<!--
~1.5 min. The point: the bottleneck moved from collecting photons to looking at them.
Rubin numbers are from NOIRLab ("20 terabytes of raw images every night", "up to 10 million alerts", "60 petabytes by the end of the survey"): https://noirlab.edu/public/blog/data-deluge
Ask the room: "If one alert took you 1 second to look at, how long would one night of Rubin alerts take?" (10^7 s ≈ 116 days.)
[GUESS] SDSS row: fill in exact numbers for the DR you prefer; I left it approximate.
-->

---

## Galaxy Zoo (2007): the human solution

[IMAGE: Galaxy Zoo classification interface, or a grid of SDSS galaxies]

- ~900,000 SDSS galaxies, classified by eye as spiral / elliptical / merger
- Launched 11 July 2007; ~70,000 classifications **per hour** within a day
- First year: **>50 million classifications from >150,000 volunteers**
- Each galaxy seen by many people → *vote fractions*, i.e. labels with uncertainty

Lintott et al. 2008, MNRAS 389, 1179

<!--
~1.5 min. Tell the story: Kevin Schawinski had classified ~50,000 galaxies by hand himself and realised it didn't scale; Galaxy Zoo put the task online. [Anecdote widely told, e.g. Physics World "Eyeballing the universe"; cite cautiously.]
Key idea for later: Galaxy Zoo produced a huge set of LABELLED examples. That is exactly what ML needs. Citizen science didn't just get replaced by ML; it created the training data that made ML possible.
Numbers: Wikipedia/Galaxy Zoo team; the 50M/150k figure is for the first year.
-->

---

## ...and its limit

- Galaxy Zoo DECaLS (2022): 314,000 galaxies, volunteers **+ deep learning** together (Walmsley et al. 2022)
- Euclid and Rubin will image **billions** of galaxies
- Volunteers are precious: use them for the **hard, rare, interesting** cases, let machines do the rest

**This is the pattern across astronomy:** humans define the task and provide labels; machines scale it up.

<!--
~1 min. Bridge: modern Galaxy Zoo projects use ML to pick which galaxies humans should look at (active learning), and the models (Zoobot) are trained on volunteer votes.
-->

---

## ML in astronomy is older than you think

- **1992:** neural networks classify galaxy morphology (Storrie-Lombardi, Lahav et al., MNRAS 259, 8P)
- **1990s:** neural networks and decision trees separate stars from galaxies in sky surveys
- **2000s:** random forests and SVMs for photometric redshifts and classification
- **2014–15:** deep convolutional networks win the Kaggle *Galaxy Zoo* challenge (Dieleman, Willett & Dambre 2015)
- **2020s:** generative models, simulation-based inference, foundation models (next session)

<!--
~1 min. Point: what changed around 2012 was not the idea of neural nets but (1) GPUs, (2) big labelled datasets, (3) better training tricks. Astronomy got all three.
Good reference for this whole slide: Smith & Geach 2023, "Astronomia ex machina", arXiv:2211.03796.
-->

---

## What *is* machine learning?

**Traditional modelling (fitting a physical model):**
physics → model with parameters → fit parameters to data

**Machine learning:**
lots of examples → flexible model with *many* parameters → fit so it reproduces the examples → use it on new data

> ML = **fitting a very flexible function to data**, then checking it works on data it has never seen.

<!--
~1 min. This framing helps astronomers a lot: they already know chi-squared minimisation and MCMC. Training a neural net is "just" minimising a loss function over millions of parameters with gradient descent.
The difference: the model is not physically motivated, so we must test it much more carefully on unseen data.
-->

---

## The vocabulary, in one picture

[IMAGE: diagram: table of objects (rows) × measurements (columns) → model → predicted class; arrow back labelled "loss → update"]

- **Features** (X): what we measure, e.g. *u, g, r, i, z* magnitudes, or pixels
- **Labels** (y): what we want to predict, e.g. star / galaxy / quasar
- **Model**: the function f(X) ≈ y (random forest, neural network, ...)
- **Loss**: how wrong the predictions are (like χ²)
- **Training**: adjusting the model to lower the loss

<!--
~1.5 min. Use the Part A notebook data as the running example: each row is an SDSS object, columns are ugriz magnitudes, label is the spectroscopic class. The labels come from spectra (expensive), features from photometry (cheap). That's the whole value proposition: predict the expensive thing from the cheap thing. Same logic as photometric redshifts.
-->

---

## Supervised vs. unsupervised

| | Supervised | Unsupervised |
|---|---|---|
| Have labels? | yes | no |
| Tasks | classification (discrete), regression (continuous) | clustering, dimensionality reduction, anomaly detection |
| Astro examples | galaxy morphology, star/galaxy/QSO, photo-z | finding groups of similar spectra, "weird" objects |
| Today | ✅ | next session |

<!--
~45 s. Regression example the audience knows: photometric redshift is regression (template fitting does it with physical templates; ML does it by learning from spectroscopic redshifts).
-->

---

## Two models we'll use today

**Random forest** (Part A)
- Many decision trees ("is g−r > 0.6? then...") voting together
- Works great on tables of numbers, fast, hard to break. **Try this first.**

**Neural network** (Part B)
- Layers of simple units: each computes a weighted sum, then a nonlinearity
- Trained by **gradient descent**: nudge every weight to lower the loss, repeat
- Can learn its *own* features from raw data (pixels, spectra)

[IMAGE: one decision tree next to a small neural network diagram]

<!--
~1.5 min. Don't go into backprop maths. One sentence: "the computer uses calculus to work out which direction to nudge each of the millions of weights to make the loss a little smaller, and repeats this thousands of times."
Recommend 3Blue1Brown videos for intuition (in further_reading.md).
-->

---

## Doing it honestly: train / validation / test

[IMAGE: a bar split into 70% train | 15% validation | 15% test]

- **Train** on one part, **tune** on another, **report** on a part you never touched
- **Overfitting:** a flexible model can memorise the training set. Training accuracy 100%, test accuracy poor.
- Analogy: grading students on the exact homework problems they've already seen

<!--
~1.5 min. This is THE most important slide for people new to ML. If they remember one thing: always evaluate on held-out data.
Astro-specific twist: random splits are not always enough. If your test set comes from the same sky region / same survey / same simulation as training, you may be fooling yourself. Real deployment = different survey, different noise.
-->

---

## Accuracy is not enough

[IMAGE: confusion matrix from the notebook (star/galaxy/QSO)]

- **Class imbalance:** if 95% of objects are galaxies, "always say galaxy" is 95% accurate and useless
- **Confusion matrix:** which classes get mixed up? (quasars ↔ stars, as expected from colours)
- **Precision / recall:** "of the things I called quasars, how many were?" vs "of all quasars, how many did I find?"

<!--
~1 min. In the notebook they'll see that most errors are QSO↔star, which makes physical sense: point sources with similar colours at some redshifts. Ask: "which would you rather have for a quasar follow-up programme, high precision or high recall?" (Depends on telescope time cost.)
-->

---

## Did it learn the right thing?

- Models exploit **any** shortcut that predicts the label
- Example (you'll try it): include *redshift* as a feature → near-perfect star/galaxy/QSO separation. But redshift came from the **spectrum**, the same spectrum that gave the label. That's **data leakage**.
- Other classic traps: image artifacts, survey-specific noise, labels that encode human bias

> Always ask: *could the model be cheating?*

<!--
~1 min. Stars have z ≈ 0, so redshift alone basically separates stars from everything else. Students will see accuracy jump. Point: in real use you wouldn't have a spectroscopic z for the objects you're classifying photometrically.
-->

---

## From numbers to pixels: convolutional neural networks

[IMAGE: a 3×3 filter sliding across a galaxy image → feature map; then stack of layers: edges → arms/bulges → class]

- A **convolution** = a small filter slid across the image (like a smoothing kernel, but *learned*)
- Early layers find edges and blobs; deeper layers find bulges, spiral arms, bars
- The same filter is used everywhere → galaxies look the same anywhere in the stamp
- Output: probabilities for each class

<!--
~1.5 min. Astronomers already know convolution from PSFs and smoothing. The new idea: the network learns the kernels itself, and stacks many of them.
Good image source: Dieleman et al. 2015 figure of learned filters, or any CNN schematic (draw your own to avoid copyright issues).
-->

---

## Hands-on (30 min)

**Notebook:** `session1_classification.ipynb` (Colab: Runtime → Change runtime type → T4 GPU)

- **Part A (~15 min):** star / galaxy / quasar from SDSS *ugriz* with a random forest
- **Part B (~15 min):** a small CNN on **Galaxy10 SDSS** (21,785 Galaxy Zoo images, 10 classes)

Work in pairs. Cells marked **✏️ Try it** are where you change things.

**Take-home question:** what do *you* do by eye or by hand, over and over, in your research?

<!--
Walk around. Common issues: forgot to enable GPU (Part B still works, ~3x slower); Galaxy10 download slow on conference Wi-Fi (have a USB stick / shared Drive copy as backup [TODO Aryana]).
At ~45 min, stop and show the CNN confusion matrix on screen: which morphologies get confused? (edge-on with/without bulge, the spiral tightness classes.) Ask whether humans would also confuse them: yes, the labels themselves are noisy votes.
-->
