---
title: Good research code habits
hero: true
kicker: "AstroSoft · Self-paced · Any time"
lede: "How to write research code that you, your collaborators and your referee can still run in two years. For people who already use Python and the terminal."
chips: ["Self-paced", "~20-minute read", "Checklist before you submit a paper"]
---

<h2 id="why">Why this matters</h2>

Most research code is written in a hurry by one person and then has to be rerun months later: for a referee report, a new dataset, a thesis chapter or a student who takes over the project. Nobody expects research code to be perfect, but a few habits make it far easier to trust, rerun and share. None of these needs extra tools beyond Git and Python (see the [GitHub crash course](../github-crash-course/) if Git is new to you).

**Contents:** [Lay out the project](#layout) · [Pin the environment](#env) · [Readable code](#readable) · [From notebooks to a package](#package) · [Test what matters](#tests) · [Data and secrets](#data) · [Reproducible results](#results) · [Share and get credit](#credit) · [AI coding assistants](#ai) · [Checklist](#checklist)

<h2 id="layout">1. Lay out the project the same way every time</h2>

A predictable layout means anyone (including you, later) knows where things are:

```text
my-project/
├── README.md            # what this is, how to install, how to reproduce the results
├── LICENSE
├── environment.yml      # or pyproject.toml + uv.lock (see section 2)
├── pyproject.toml       # makes src/ installable (section 4)
├── src/myproject/       # reusable functions: the real code
├── scripts/             # short scripts that run the analysis, one per step or figure
├── notebooks/           # exploration and plots; import from src/, don't define everything here
├── tests/               # small checks for src/ (section 5)
├── data/                # NOT in Git: listed in .gitignore, README says where it comes from
└── figures/             # generated outputs, ideally also ignored and remade by scripts
```

The README is the most important file. At minimum it says what the code does, how to install it, where the data come from, and **which command makes each figure or table in the paper**.

<h2 id="env">2. Pin your environment</h2>

"It worked on my laptop" usually means a different package version. Record the environment in a file that lives in the repository.

**With conda** (good when you need non-Python libraries, compilers or packages from conda-forge):

```bash
conda env export --from-history > environment.yml   # packages you asked for, readable
conda env export > environment-lock.yml             # every exact version, for exact reruns
conda env create -f environment.yml                 # recreate it on another machine
```

**With [uv](https://docs.astral.sh/uv/)** (fast, pure-Python projects):

```bash
uv init my-project && cd my-project
uv add numpy astropy matplotlib     # records them in pyproject.toml and pins exact versions in uv.lock
uv run python scripts/make_fig1.py  # runs inside the project's environment
uv sync                             # a collaborator gets the identical environment
```

Commit `environment.yml` or `pyproject.toml` + `uv.lock`. Update them when you add a package, not the week before submission.

<h2 id="readable">3. Write code that reads like the method section</h2>

- **Small functions that do one thing,** with names that say what they compute: `fit_rotation_curve(r, v, v_err)` rather than `doit2(x, y, z)`. If a notebook cell is longer than a screen, it probably wants to be a function.
- **Docstrings** for every function someone else might call: what goes in (with units), what comes out, and a reference for the method. The NumPy style is the common one in astronomy:

```python
def luminosity_distance(z, H0=70.0, Om0=0.3):
    """Luminosity distance in a flat Lambda-CDM universe.

    Parameters
    ----------
    z : float or array
        Redshift.
    H0 : float
        Hubble constant in km/s/Mpc.
    Om0 : float
        Matter density today.

    Returns
    -------
    astropy.units.Quantity
        Luminosity distance in Mpc.
    """
```

- **No magic numbers.** Put constants and choices (apertures, cuts, priors) at the top of the file or in a config file, with a comment saying where they come from.
- **Use units and existing tools.** `astropy.units` and `astropy.cosmology` already handle units and cosmology correctly; reuse well-tested code instead of rewriting it.
- **Don't copy and paste code between notebooks.** The second time you copy a block, move it into `src/` and import it.

<h2 id="package">4. From notebooks to a small package</h2>

Notebooks are great for exploring and plotting, but code that lives only in notebooks is hard to reuse and test. Move the functions into `src/myproject/` and make the folder installable with a minimal `pyproject.toml`:

```toml
[build-system]
requires = ["setuptools>=61"]
build-backend = "setuptools.build_meta"

[project]
name = "myproject"
version = "0.1.0"
requires-python = ">=3.10"
dependencies = ["numpy", "astropy"]
```

Then install it once in *editable* mode, so changes to the source are picked up immediately:

```bash
pip install -e .        # or: uv pip install -e .
```

Now any notebook or script can do `from myproject.fitting import fit_rotation_curve`. In Jupyter, `%load_ext autoreload` and `%autoreload 2` reload your edited functions without restarting the kernel.

<h2 id="tests">5. Test the parts that matter</h2>

You don't need full test coverage. A handful of checks on the functions your results depend on catches most silent bugs, especially after you change something months later. Put them in `tests/` and run them with [pytest](https://docs.pytest.org):

```python
# tests/test_cosmology.py
import numpy as np
from myproject.cosmology import luminosity_distance

def test_zero_redshift():
    assert luminosity_distance(0).value == 0

def test_matches_astropy():
    from astropy.cosmology import FlatLambdaCDM
    ref = FlatLambdaCDM(H0=70, Om0=0.3).luminosity_distance(1.0)
    assert np.isclose(luminosity_distance(1.0).value, ref.value, rtol=1e-4)
```

```bash
pip install pytest
pytest            # finds and runs every test_*.py file
```

Good tests for research code: a known analytic answer, a limiting case, a comparison with an established package, and a tiny simulated dataset where you know the true parameters. Once tests exist, GitHub Actions can run them on every push for free.

<h2 id="data">6. Data and secrets</h2>

- **Treat raw data as read-only.** Scripts read from `data/raw/` and write to `data/processed/` or `figures/`; never edit the raw files by hand.
- **Record provenance** in the README: archive, query or data release, date downloaded, and the command or script that fetched it. Best of all is a script that downloads it (for example with `astroquery`).
- **Keep data and outputs out of Git** (`.gitignore`). For data you produce and want to share, use [Zenodo](https://zenodo.org) or your archive of choice and link the DOI.
- **Never commit passwords, tokens or API keys.** Read them from environment variables or a `.env` file that is in `.gitignore`. If one is ever pushed, revoke it immediately: deleting the file does not remove it from the history.

<h2 id="results">7. Make every result reproducible</h2>

- **One script (or notebook) per figure or table**, named after it (`scripts/fig3_mass_function.py`). "Restart kernel and run all" should reproduce a notebook's outputs.
- **Set random seeds** for anything stochastic (`rng = np.random.default_rng(42)`), and say so.
- **Record versions:** the environment file, plus the Git commit the results came from. Printing `git rev-parse --short HEAD` into your output logs makes this automatic.
- **Tag the version used for a paper:** `git tag -a paper-v1 -m "Submitted version" && git push --tags`, or make a GitHub *release*. You can always return to exactly that code.

<h2 id="credit">8. Share your code and get credit for it</h2>

- **Add a licence** (MIT or BSD-3-Clause are common in astronomy). Without one, others are legally not allowed to reuse your code.
- **Get a DOI:** connect your GitHub account to [Zenodo](https://help.zenodo.org/docs/github/), switch on the repository, and every GitHub release is archived with a citable DOI.
- **Add a `CITATION.cff` file** to the repository: GitHub then shows a "Cite this repository" button. Generate one with [cffinit](https://citation-file-format.github.io/cff-initializer-javascript/).
- **Register larger codes** with the [Astrophysics Source Code Library (ASCL)](https://ascl.net), which is indexed by ADS, so citations to your code are counted.
- **Cite the software and data you use.** Most packages say how (for example `import astropy; print(astropy.__citation__)`), surveys give an acknowledgement text, and AAS journals have a `\software{}` tag for this. Find the papers on [NASA ADS](https://ui.adsabs.harvard.edu).

<h2 id="ai">9. Using AI coding assistants responsibly</h2>

AI assistants (Copilot, ChatGPT, Claude and others) can save a lot of time on boilerplate, plotting and unfamiliar libraries. They also produce code that looks right and is subtly wrong. Some ground rules for research code:

- **You are responsible for every line.** Read and understand what it wrote before you run it on your data; if you can't explain it, don't use it.
- **Check the science, not only that it runs.** Units, cosmology conventions, sign conventions and edge cases are exactly where generated code goes wrong. This is where your tests from section 5 pay off.
- **Verify every citation, function and parameter it names.** Assistants sometimes invent papers or arguments that don't exist.
- **Mind what you paste in.** Don't share credentials, or proprietary or embargoed data, unless the tool is approved for that by your collaboration or institution.
- **Follow your journal's and collaboration's policy** on disclosing AI use.

<h2 id="checklist">10. Checklist before you submit a paper</h2>

<ol class="steps">
  <li>The README says how to install the code and which command makes each figure and table.</li>
  <li>The environment file is up to date, and a fresh environment built from it runs everything.</li>
  <li>Every figure is made by a script or a notebook that runs top to bottom.</li>
  <li>Tests pass, and random seeds are fixed.</li>
  <li>No data, passwords or tokens are in the repository; the README says where the data come from.</li>
  <li>The code has a licence, a release or tag for this paper, and a DOI (Zenodo) you cite in the paper.</li>
  <li>You cite the software and data you used.</li>
</ol>

New to Git and GitHub? Start with the [GitHub crash course](../github-crash-course/).
