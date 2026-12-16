---
title: GitHub crash course
hero: true
kicker: "AstroSoft · Part 1 · Week 1"
lede: "Everything you need to keep your code under version control, share it on GitHub, and run notebooks on your laptop or in Google Colab. Assumes you use the terminal; no Git experience needed."
chips: ["Week 1, Jan 4–8, 2027", "~25-minute live session", "Self-paced guide below"]
tbd: "The exact day will be announced in class."
---

<h2 id="overview">What this is</h2>

This page is a complete, self-paced guide. In class we do a short live version (slides and a hands-on exercise); everything you need afterwards is written down here, so you can come back to it at any point in the course, or years later.

<div class="grid">
  <article class="card">
    <div class="num">In class</div>
    <h3>Live session</h3>
    <p>A short talk, then the <a href="#exercise">hands-on exercise</a>: create a repository, commit, push, and open a notebook from GitHub in Colab.</p>
    <div class="btns">
      <a class="btn primary" href="#exercise">Go to the exercise</a>
      <a class="btn" href="https://docs.google.com/presentation/d/1BRvyw60nJCLKifUJ-Kf11llh-t7NYnIAtRw3L-J3Azw/edit?usp=sharing">Slides</a>
    </div>
  </article>
  <article class="card">
    <div class="num">Before class</div>
    <h3>Do the one-time setup</h3>
    <p>Steps 1–4 below take about 20 minutes. If something fails, don't worry: we fix it together at the start of the session.</p>
    <div class="btns">
      <a class="btn primary" href="#setup">Start setup</a>
      <a class="btn" href="#cheatsheet">Cheat sheet</a>
    </div>
  </article>
  <article class="card">
    <div class="num">After class</div>
    <h3>Good research code habits</h3>
    <p>Layout, pinned environments, tests, reproducible figures, DOIs and citing software: how to make research code others can rerun.</p>
    <div class="btns">
      <a class="btn primary" href="#habits">Read the habits</a>
      <a class="btn" href="#paper-checklist">Paper checklist</a>
    </div>
  </article>
</div>

**Contents:** [Git and GitHub in one minute](#basics) · [One-time setup](#setup) · [The everyday loop](#loop) · [Notebooks and Colab](#colab) · [Working with others](#together) · [Good habits for research code](#habits) · [Hands-on exercise](#exercise) · [Cheat sheet](#cheatsheet) · [When things go wrong](#trouble) · [Learn more](#more)

<h2 id="basics">1. Git and GitHub in one minute</h2>

- **Git** is a program on your computer that records the history of a folder. Every time you *commit*, Git saves a snapshot of your files with a short message. You can always go back, compare versions, or see who changed what. No more `analysis_final_v3_REALLY_final.py`.
- **GitHub** is a website that stores a copy of that history online (a *remote*). It is your backup, the way you share code with collaborators and advisors, and where most astronomy software lives (Astropy, the SDSS and Rubin pipelines, and so on).
- A **repository** ("repo") is one project folder tracked by Git.

Your files move through four places:

| Place | What it is | Command that moves files onward |
|---|---|---|
| Working folder | The files you edit | `git add` |
| Staging area | Changes you have picked for the next snapshot | `git commit` |
| Local history | Snapshots saved on your computer | `git push` |
| GitHub | The shared, backed-up copy online | `git pull` brings others' changes back |

<h2 id="setup">2. One-time setup</h2>

### Step 1: Create a GitHub account

1. Go to [github.com/signup](https://github.com/signup). Use an email you will keep after you graduate, and add your university email as a second address later.
2. Pick a professional username: it appears in your repository links (for example `github.com/your-name/thesis-code`).
3. GitHub will ask you to turn on **two-factor authentication**. Use an authenticator app on your phone and save the recovery codes somewhere safe.
4. Optional but useful: as a student you can apply for the free [GitHub Student Developer Pack](https://education.github.com/pack).

### Step 2: Install Git

Check whether Git is already installed:

```bash
git --version
```

If you see a version number, skip to Step 3. Otherwise:

- **macOS:** run `xcode-select --install` and accept the prompt (this installs Git with Apple's command line tools).
- **Windows:** install [Git for Windows](https://gitforwindows.org) with the default options. Afterwards use the **Git Bash** program for all commands on this page.
- **Linux (Ubuntu/Debian):** `sudo apt install git`

### Step 3: Tell Git who you are

Git stamps every commit with a name and an email. Run these once (use your own name, and the email of your GitHub account):

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git config --global init.defaultBranch main
```

### Step 4: Connect your computer to GitHub

GitHub no longer accepts your account password when you push from the terminal. The easiest way to sign in is the official **GitHub CLI** (`gh`):

- **macOS:** install [Homebrew](https://brew.sh) if you don't have it, then `brew install gh`
- **Windows:** `winget install --id GitHub.cli` (or the installer from [cli.github.com](https://cli.github.com))
- **Linux:** follow the instructions at [cli.github.com](https://cli.github.com)

Then run:

```bash
gh auth login
```

Answer: **GitHub.com** → **HTTPS** → **Yes** (authenticate Git with your GitHub credentials) → **Login with a web browser**. Copy the one-time code it shows, paste it in the browser page, and approve. Check it worked with `gh auth status`.

<p class="muted">Prefer SSH keys? That works too: follow GitHub's guide <a href="https://docs.github.com/en/authentication/connecting-to-github-with-ssh">Connecting to GitHub with SSH</a>. You only need one of the two methods.</p>

### Step 5: Python on your own computer (optional if you use Colab)

All course notebooks run in [Google Colab](https://colab.research.google.com) with nothing to install. To run Python locally as well, we recommend **Miniforge**, a small installer for the `conda` package manager:

- **macOS / Linux:**
  ```bash
  curl -L -O "https://github.com/conda-forge/miniforge/releases/latest/download/Miniforge3-$(uname)-$(uname -m).sh"
  bash Miniforge3-$(uname)-$(uname -m).sh
  ```
  Close and reopen the terminal afterwards.
- **Windows:** download and run the [Miniforge3 Windows installer](https://github.com/conda-forge/miniforge/releases/latest/download/Miniforge3-Windows-x86_64.exe), then use **Miniforge Prompt** from the Start menu.

Then create one environment for this course and start Jupyter:

```bash
conda create -n astrosoft python=3.11 numpy scipy matplotlib pandas astropy jupyterlab -y
conda activate astrosoft
jupyter lab
```

An *environment* is an isolated set of packages, so one project can't break another. Run `conda activate astrosoft` each time you open a new terminal.

<h2 id="loop">3. The everyday loop</h2>

**Start a project** on GitHub: click **+** (top right) → **New repository**. Give it a name, tick **Add a README**, choose the **Python** `.gitignore` template, and click **Create repository**. Then copy it to your computer:

```bash
cd ~/Documents            # or wherever you keep projects
git clone https://github.com/your-name/your-repo.git
cd your-repo
```

**Every working session** then follows the same loop:

```bash
git pull                          # 1. get the latest version first
# ... edit files, run code ...
git status                        # 2. see what changed
git add analysis.py figures/      # 3. pick the changes to save
git commit -m "Fit the rotation curve with an NFW profile"   # 4. snapshot
git push                          # 5. send it to GitHub
```

Write commit messages that say *what* changed and *why*, in a short sentence. Commit small and often: a commit per logical step is ideal.

Useful extras:

- `git diff` shows exactly what you changed since the last commit.
- `git log --oneline` lists past commits.
- `git restore file.py` throws away your uncommitted edits to one file (careful: this cannot be undone).

Already have a folder of code that isn't on GitHub yet? From inside that folder: `gh repo create` and follow the prompts (choose *Push an existing local repository*), after `git init`, `git add .` and a first `git commit`.

<h2 id="colab">4. Notebooks and Google Colab</h2>

- **Open any notebook from GitHub in Colab:** replace `https://github.com/` in the notebook's address with `https://colab.research.google.com/github/`. That's what the *Open in Colab* buttons on this site do.
- **Save your Colab work back to GitHub:** in Colab, **File → Save a copy in GitHub**. Pick the repository and branch, write a commit message, and Colab commits for you. (The first time, it asks permission to access your GitHub account.)
- **Your Colab edits are not saved to GitHub automatically.** A notebook opened from GitHub is a temporary copy: use *Save a copy in GitHub* or *Save a copy in Drive*, or your changes are lost when the session ends.
- **GPU:** Runtime → Change runtime type → T4 GPU (free, with daily limits).
- **Keep notebooks small in Git:** before committing, clear large outputs (Edit → Clear all outputs in Colab, or *Clear Outputs of All Cells* in JupyterLab) unless the figures are the point.

<h2 id="together">5. Working with others</h2>

**Branches** let you try something without touching the working version:

```bash
git switch -c new-fitting-method   # create a branch and move to it
# ... edit, add, commit as usual ...
git push -u origin new-fitting-method
```

On GitHub, a yellow banner offers **Compare & pull request**. A **pull request** (PR) shows your changes so a collaborator can review and comment before they are **merged** into `main`. After merging: `git switch main` and `git pull`.

- **Collaborators:** to let a classmate push to your repository, go to Settings → Collaborators → Add people.
- **Forks:** to suggest changes to someone else's project (for example an open-source package), click **Fork** to get your own copy, push to it, and open a pull request back to the original.
- **Merge conflicts** happen when two people change the same lines. Git marks the spot in the file with `<<<<<<<`, `=======` and `>>>>>>>`. Edit the file to keep the right version, delete the markers, then `git add` the file and `git commit`.

<h2 id="habits">6. Good habits for research code</h2>

Most research code is written in a hurry by one person and then has to be rerun months later: for a referee report, a new dataset, a thesis chapter or a student who takes over the project. Nobody expects research code to be perfect, but a few habits make it far easier to trust, rerun and share. None of these needs extra tools beyond Git and Python.

**In this section:** [Essentials](#essentials) · [Project layout](#layout) · [Pin the environment](#env) · [Readable code](#readable) · [Notebooks to a package](#package) · [Tests](#tests) · [Data and secrets](#data) · [Reproducible results](#results) · [Share and get credit](#credit) · [AI coding assistants](#ai) · [Paper checklist](#paper-checklist)

<h3 id="essentials">The essentials for any repository</h3>

- **Never commit passwords, API keys or tokens.** Anything pushed to a public repository should be treated as public forever, even if you delete it later. Keep secrets in a file listed in `.gitignore`, or in environment variables.
- **Keep data out of Git.** Git is for code and small files. GitHub warns about files over 50 MB and blocks files over 100 MB. List data folders in `.gitignore` and write in your README where the data come from (a survey archive, Zenodo, a shared drive).
- **Write a README**: what the project does, how to install it, how to run it. Your future self is your most frequent reader.
- **Add a licence** if you share code publicly (MIT or BSD are common in astronomy), so others are allowed to reuse it.
- **Pull before you start, push when you stop.** That avoids most conflicts.

A starting `.gitignore` for astronomy projects:

```text
# Python
__pycache__/
.ipynb_checkpoints/
# Data and large outputs
data/
*.fits
*.h5
*.hdf5
# Secrets
.env
```

<h3 id="layout">Lay out the project the same way every time</h3>

A predictable layout means anyone (including you, later) knows where things are:

```text
my-project/
├── README.md            # what this is, how to install, how to reproduce the results
├── LICENSE
├── environment.yml      # or pyproject.toml + uv.lock (see below)
├── pyproject.toml       # makes src/ installable (below)
├── src/myproject/       # reusable functions: the real code
├── scripts/             # short scripts that run the analysis, one per step or figure
├── notebooks/           # exploration and plots; import from src/, don't define everything here
├── tests/               # small checks for src/ (below)
├── data/                # NOT in Git: listed in .gitignore, README says where it comes from
└── figures/             # generated outputs, ideally also ignored and remade by scripts
```

The README is the most important file. At minimum it says what the code does, how to install it, where the data come from, and **which command makes each figure or table in the paper**.

<h3 id="env">Pin your environment</h3>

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

<h3 id="readable">Write code that reads like the method section</h3>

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

<h3 id="package">From notebooks to a small package</h3>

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

<h3 id="tests">Test the parts that matter</h3>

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

<h3 id="data">Data and secrets</h3>

- **Treat raw data as read-only.** Scripts read from `data/raw/` and write to `data/processed/` or `figures/`; never edit the raw files by hand.
- **Record provenance** in the README: archive, query or data release, date downloaded, and the command or script that fetched it. Best of all is a script that downloads it (for example with `astroquery`).
- **Keep data and outputs out of Git** (`.gitignore`). For data you produce and want to share, use [Zenodo](https://zenodo.org) or your archive of choice and link the DOI.
- **Never commit passwords, tokens or API keys.** Read them from environment variables or a `.env` file that is in `.gitignore`. If one is ever pushed, revoke it immediately: deleting the file does not remove it from the history.

<h3 id="results">Make every result reproducible</h3>

- **One script (or notebook) per figure or table**, named after it (`scripts/fig3_mass_function.py`). "Restart kernel and run all" should reproduce a notebook's outputs.
- **Set random seeds** for anything stochastic (`rng = np.random.default_rng(42)`), and say so.
- **Record versions:** the environment file, plus the Git commit the results came from. Printing `git rev-parse --short HEAD` into your output logs makes this automatic.
- **Tag the version used for a paper:** `git tag -a paper-v1 -m "Submitted version" && git push --tags`, or make a GitHub *release*. You can always return to exactly that code.

<h3 id="credit">Share your code and get credit for it</h3>

- **Add a licence** (MIT or BSD-3-Clause are common in astronomy). Without one, others are legally not allowed to reuse your code.
- **Get a DOI:** connect your GitHub account to [Zenodo](https://help.zenodo.org/docs/github/), switch on the repository, and every GitHub release is archived with a citable DOI.
- **Add a `CITATION.cff` file** to the repository: GitHub then shows a "Cite this repository" button. Generate one with [cffinit](https://citation-file-format.github.io/cff-initializer-javascript/).
- **Register larger codes** with the [Astrophysics Source Code Library (ASCL)](https://ascl.net), which is indexed by ADS, so citations to your code are counted.
- **Cite the software and data you use.** Most packages say how (for example `import astropy; print(astropy.__citation__)`), surveys give an acknowledgement text, and AAS journals have a `\software{}` tag for this. Find the papers on [NASA ADS](https://ui.adsabs.harvard.edu).

<h3 id="ai">Using AI coding assistants responsibly</h3>

AI assistants (Copilot, ChatGPT, Claude and others) can save a lot of time on boilerplate, plotting and unfamiliar libraries. They also produce code that looks right and is subtly wrong. Some ground rules for research code:

- **You are responsible for every line.** Read and understand what it wrote before you run it on your data; if you can't explain it, don't use it.
- **Check the science, not only that it runs.** Units, cosmology conventions, sign conventions and edge cases are exactly where generated code goes wrong. This is where your tests pay off.
- **Verify every citation, function and parameter it names.** Assistants sometimes invent papers or arguments that don't exist.
- **Mind what you paste in.** Don't share credentials, or proprietary or embargoed data, unless the tool is approved for that by your collaboration or institution.
- **Follow your journal's and collaboration's policy** on disclosing AI use.

<h3 id="paper-checklist">Checklist before you submit a paper</h3>

<ol class="steps">
  <li>The README says how to install the code and which command makes each figure and table.</li>
  <li>The environment file is up to date, and a fresh environment built from it runs everything.</li>
  <li>Every figure is made by a script or a notebook that runs top to bottom.</li>
  <li>Tests pass, and random seeds are fixed.</li>
  <li>No data, passwords or tokens are in the repository; the README says where the data come from.</li>
  <li>The code has a licence, a release or tag for this paper, and a DOI (Zenodo) you cite in the paper.</li>
  <li>You cite the software and data you used.</li>
</ol>

<h2 id="exercise">7. Hands-on exercise (about 15 minutes)</h2>

Work in pairs if you like, but each person does every step on their own account.

1. On GitHub, create a new **public** repository called `astrosoft-practice` with a README and the Python `.gitignore`.
2. Clone it to your computer and `cd` into it.
3. Create a file `hello.py` that prints your name and today's date. Run it with `python hello.py`.
4. `git status`, `git add hello.py`, `git commit -m "Add hello script"`, `git push`.
5. Refresh the repository page on GitHub: your file and commit message are there.
6. Edit `README.md` **on GitHub** (pencil icon), describe the repository in one sentence, and commit there.
7. Back in the terminal: `git pull`. Open `README.md` locally: the change you made on the website is now on your computer.
8. Open Colab, create a new notebook with one plotting cell, and use **File → Save a copy in GitHub** to save it into `astrosoft-practice`.
9. Open that notebook from GitHub in Colab with the `colab.research.google.com/github/...` trick from section 4.
10. *Bonus:* add your neighbour as a collaborator. Each of you creates a branch, edits a different line of the other's README, and opens a pull request. Review and merge each other's PR.

If all of this worked, you have everything you need for the rest of the course.

<h2 id="cheatsheet">8. Cheat sheet</h2>

| I want to… | Command |
|---|---|
| Copy a repository to my computer | `git clone URL` |
| Get the latest changes | `git pull` |
| See what changed | `git status`, `git diff` |
| Save a snapshot | `git add FILES` then `git commit -m "message"` |
| Upload my commits | `git push` |
| See the history | `git log --oneline` |
| Start a branch | `git switch -c NAME` |
| Go back to main | `git switch main` |
| Discard my edits to a file | `git restore FILE` |
| Unstage a file I added by mistake | `git restore --staged FILE` |
| Start a new environment | `conda create -n NAME python=3.11` |
| Use an environment | `conda activate NAME` |

<h2 id="trouble">9. When things go wrong</h2>

- **"Authentication failed" or "Permission denied" on push:** run `gh auth login` again (Step 4). Check that the repository belongs to you or that you were added as a collaborator.
- **"Updates were rejected because the remote contains work that you do not have locally":** someone (or you, on the website) pushed first. Run `git pull`, fix any conflict, then `git push`.
- **"Please tell me who you are":** do Step 3.
- **You committed a large file or a password:** don't push. Ask for help; it can be removed from the history before it reaches GitHub. If it was already pushed, change the password immediately.
- **`conda: command not found`:** close and reopen the terminal after installing Miniforge (on Windows, use Miniforge Prompt).
- **Lost in a strange state:** `git status` always tells you where you are and usually suggests the next command. Read it before searching the web.

<h2 id="more">10. Learn more</h2>

- [Software Carpentry: Version Control with Git](https://swcarpentry.github.io/git-novice/): the best gentle, research-oriented introduction.
- [GitHub Skills](https://skills.github.com): short interactive courses that run inside GitHub.
- [Pro Git](https://git-scm.com/book): the free, complete book on Git.
- [GitHub Docs: Get started](https://docs.github.com/en/get-started).
- Next in this course: [AI in Astronomy](../ai-in-astronomy/), which uses all of the above.
