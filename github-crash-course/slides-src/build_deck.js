// GitHub crash course deck (AstroSoft, week 1)
const pptxgen = require("pptxgenjs");
const React = require("react");
const RDS = require("react-dom/server");
const sharp = require("sharp");
const fa = require("react-icons/fa");

const C = { text: "E8ECF4", muted: "AEB8CC", amber: "E8973A", teal: "6FD3D3", card: "1A2547", line: "34457A", white: "FFFFFF", code: "0E1530" };
const H = "Playfair Display", B = "Lora", M = "Courier New";

async function icon(Comp, color) {
  const svg = RDS.renderToStaticMarkup(React.createElement(Comp, { color: "#" + color, size: 256 }));
  const buf = await sharp(Buffer.from(svg)).png().toBuffer();
  return "image/png;base64," + buf.toString("base64");
}

(async () => {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_16x9";
  pres.title = "GitHub crash course";
  pres.author = "Aryana Haghjoo";
  pres.theme = { headFontFace: H, bodyFontFace: B };
  pres.defineSlideMaster({ title: "TITLE", background: { path: "img/bgt.jpg" }, objects: [] });
  pres.defineSlideMaster({
    title: "CONTENT", background: { path: "img/bgc.jpg" },
    objects: [{ placeholder: { options: { name: "title", type: "title", x: 0.55, y: 0.32, w: 8.9, h: 0.75, fontFace: H, fontSize: 30, bold: true, color: C.white, valign: "middle", align: "left", margin: 0 }, text: "" } }],
    slideNumber: { x: 9.15, y: 5.2, w: 0.5, h: 0.3, fontSize: 10, color: C.muted, fontFace: B },
  });
  const content = (title, notes) => { const s = pres.addSlide({ masterName: "CONTENT" }); s.addText(title, { placeholder: "title" }); s.addNotes(notes); return s; };
  const card = (s, x, y, w, h, name) => s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.12, fill: { color: C.card, transparency: 8 }, line: { color: C.line, width: 1 }, objectName: name });
  const txt = (s, t, o) => s.addText(t, Object.assign({ fontFace: B, fontSize: 14, color: C.text, margin: 0, isTextBox: true, valign: "top" }, o));
  const circ = async (s, x, y, d, Ic, col) => {
    s.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color: col, transparency: 82 }, line: { color: col, width: 1 } });
    s.addImage({ data: await icon(Ic, col), x: x + d * 0.25, y: y + d * 0.25, w: d * 0.5, h: d * 0.5 });
  };
  const arrow = (s, x1, y, x2, col) => s.addShape(pres.shapes.LINE, { x: x1, y, w: x2 - x1, h: 0, line: { color: col || C.muted, width: 1.5, endArrowType: "triangle" } });

  // 1. Title
  {
    const s = pres.addSlide({ masterName: "TITLE" });
    txt(s, "ASTROSOFT · PHYSICS 261 · WEEK 1", { x: 0.7, y: 1.25, w: 8.6, h: 0.35, fontSize: 13, bold: true, color: C.amber, charSpacing: 3 });
    txt(s, "GitHub crash course", { x: 0.7, y: 1.65, w: 8.6, h: 1.1, fontFace: H, fontSize: 48, bold: true, color: C.white, valign: "middle" });
    txt(s, "Version control for astronomers, from zero", { x: 0.7, y: 2.8, w: 8.6, h: 0.5, fontSize: 22, italic: true, color: C.teal });
    txt(s, "Aryana Haghjoo  ·  UC Riverside  ·  Winter 2027", { x: 0.7, y: 4.35, w: 8.6, h: 0.35, fontSize: 14, color: C.muted });
    txt(s, "Full guide: aryana-haghjoo.github.io/AstroSoft/github-crash-course", { x: 0.7, y: 4.7, w: 8.6, h: 0.35, fontSize: 14, color: C.muted });
    s.addNotes("Welcome. In the next 25 minutes we set everyone up with Git and GitHub and do one full loop: make a repository, commit, push, and open a notebook from GitHub in Colab. Everything I say is written down in the guide on the course website, so no need to take notes.");
  }

  // 2. Why version control
  {
    const s = content("Why bother with version control?", "Ask: who has a folder with files called final, final2, final_really? Git replaces that with a proper history. Four reasons on the right. Reproducibility matters most for research: a paper can point to the exact commit that made a figure.");
    card(s, 0.55, 1.3, 3.7, 3.6, "files");
    txt(s, "Without it", { x: 0.8, y: 1.5, w: 3.2, h: 0.35, fontSize: 13, bold: true, color: C.amber, charSpacing: 2 });
    const files = ["analysis.py", "analysis_v2.py", "analysis_final.py", "analysis_final_v3.py", "analysis_REALLY_final.py"];
    files.forEach((f, i) => txt(s, f, { x: 0.8, y: 1.95 + i * 0.5, w: 3.3, h: 0.4, fontFace: M, fontSize: 14, color: i === 4 ? C.white : C.muted, valign: "middle" }));
    const rows = [[fa.FaHistory, "A full history", "Every change saved, with a message. Go back any time."], [fa.FaCloudUploadAlt, "A backup", "Your work lives on GitHub, not only on one laptop."], [fa.FaUsers, "Collaboration", "Share code with your group and advisor without emailing zips."], [fa.FaFlask, "Reproducibility", "Point a paper to the exact version that made each figure."]];
    for (let i = 0; i < rows.length; i++) {
      const y = 1.3 + i * 0.92;
      await circ(s, 4.6, y, 0.62, rows[i][0], i % 2 ? C.teal : C.amber);
      txt(s, rows[i][1], { x: 5.4, y: y - 0.02, w: 4.1, h: 0.32, fontSize: 16, bold: true, color: C.white });
      txt(s, rows[i][2], { x: 5.4, y: y + 0.3, w: 4.1, h: 0.5, fontSize: 13, color: C.muted });
    }
  }

  // 3. Git vs GitHub
  {
    const s = content("Git is not GitHub", "Common confusion. Git is the tool on your laptop and works offline. GitHub is one website that hosts Git repositories; GitLab and Bitbucket are others. You can use Git without GitHub, but in this course we use both.");
    const cols = [[fa.FaLaptopCode, C.amber, "Git", "A program on your computer", ["Records snapshots (commits) of a folder", "Works offline", "Free and open source, since 2005"]], [fa.FaGithub, C.teal, "GitHub", "A website that hosts Git repositories", ["Online backup of your history", "Sharing, pull requests, issues", "Free private repos for students"]]];
    for (let i = 0; i < 2; i++) {
      const x = 0.55 + i * 4.55, [Ic, col, name, sub, pts] = cols[i];
      card(s, x, 1.3, 4.35, 3.6, name);
      await circ(s, x + 0.3, 1.55, 0.75, Ic, col);
      txt(s, name, { x: x + 1.25, y: 1.55, w: 2.9, h: 0.45, fontFace: H, fontSize: 26, bold: true, color: C.white });
      txt(s, sub, { x: x + 1.25, y: 2.0, w: 2.95, h: 0.35, fontSize: 13, italic: true, color: col });
      txt(s, pts.map((p, j) => ({ text: p, options: { bullet: true, breakLine: j < pts.length - 1 } })), { x: x + 0.35, y: 2.75, w: 3.8, h: 1.9, fontSize: 15, paraSpaceAfter: 8 });
    }
  }

  // 4. Four places
  {
    const s = content("Where your files live", "The one picture to remember. Your files go through four places. add picks which changes go into the next snapshot, commit takes the snapshot, push sends it to GitHub, pull brings other people's commits (or your own from another computer) back down.");
    const boxes = [["Working folder", "the files you edit", C.amber], ["Staging area", "changes picked for the next commit", C.amber], ["Local repository", "your commits, on your laptop", C.teal], ["GitHub", "the remote copy, online", C.teal]];
    const w = 1.95, gap = 0.37;
    boxes.forEach(([t, d, col], i) => {
      const x = 0.55 + i * (w + gap);
      card(s, x, 1.75, w, 1.55, t);
      txt(s, t, { x: x + 0.15, y: 1.9, w: w - 0.3, h: 0.6, fontFace: H, fontSize: 16, bold: true, color: col, valign: "middle", align: "center" });
      txt(s, d, { x: x + 0.15, y: 2.5, w: w - 0.3, h: 0.7, fontSize: 12, color: C.muted, align: "center" });
      if (i < 3) {
        arrow(s, x + w + 0.03, 2.3, x + w + gap - 0.03, C.text);
        txt(s, ["git add", "git commit", "git push"][i], { x: x + w - 0.35, y: 1.38, w: gap + 0.7, h: 0.3, fontFace: M, fontSize: 12, bold: true, color: C.white, align: "center" });
      }
    });
    s.addShape(pres.shapes.LINE, { x: 0.55 + w / 2, y: 3.75, w: 3 * (w + gap), h: 0, line: { color: C.teal, width: 1.5, beginArrowType: "triangle" } });
    txt(s, "git pull  (bring new commits from GitHub into your folder)", { x: 1.6, y: 3.85, w: 6.8, h: 0.35, fontFace: M, fontSize: 12, bold: true, color: C.teal, align: "center" });
    txt(s, "git status tells you, at any moment, what is in each place.", { x: 0.55, y: 4.55, w: 8.9, h: 0.35, fontSize: 15, italic: true, color: C.text, align: "center" });
  }

  // 5. One-time setup
  {
    const s = content("One-time setup (about 20 minutes)", "Most of you did this before class. If not, follow the guide during the exercise and I will come around. Common problems: forgetting to verify the email, and on Windows using the wrong terminal (use Git Bash or Miniforge Prompt).");
    const st = [[fa.FaUserPlus, "Account", "github.com, turn on two-factor login, claim the Student Pack"], [fa.FaDownload, "Install Git", "Mac: Xcode tools\nWindows: Git for Windows\nLinux: package manager"], [fa.FaCog, "Configure", "Tell Git your name and email with git config"], [fa.FaKey, "Sign in", "gh auth login\n(or set up an SSH key)"], [fa.FaPython, "Python", "Miniforge, then a conda env called astrosoft"]];
    const w = 1.66, gap = 0.155;
    for (let i = 0; i < st.length; i++) {
      const x = 0.55 + i * (w + gap);
      card(s, x, 1.3, w, 3.4, st[i][1]);
      txt(s, String(i + 1), { x: x + 0.18, y: 1.45, w: 0.5, h: 0.5, fontFace: H, fontSize: 28, bold: true, color: C.amber });
      await circ(s, x + w - 0.72, 1.45, 0.55, st[i][0], C.teal);
      txt(s, st[i][1], { x: x + 0.18, y: 2.2, w: w - 0.3, h: 0.4, fontSize: 16, bold: true, color: C.white });
      txt(s, st[i][2], { x: x + 0.18, y: 2.65, w: w - 0.3, h: 1.95, fontSize: 13, color: C.muted });
    }
  }

  // 6. Everyday loop
  {
    const s = content("The everyday loop", "This is 95 percent of daily Git. Clone once. Then every working session: pull first, work, check status, add, commit with a message that says why, push. Commit small and often; a commit is cheap.");
    card(s, 0.55, 1.3, 4.6, 2.95, "code");
    const code = [["# once per project", C.muted], ["git clone https://github.com/you/repo.git", C.white], ["cd repo", C.white], ["", C.white], ["# every working session", C.muted], ["git pull", C.teal], ["# ... edit files ...", C.muted], ["git status", C.teal], ["git add analysis.py", C.teal], ['git commit -m "Fit the SED model"', C.teal], ["git push", C.teal]];
    txt(s, code.map(([t, c], i) => ({ text: t || " ", options: { color: c, breakLine: i < code.length - 1 } })), { x: 0.8, y: 1.5, w: 4.2, h: 3.25, fontFace: M, fontSize: 12, valign: "top" });
    const steps = [["pull", "get the latest version first"], ["edit", "work as usual"], ["status", "see what changed"], ["add", "choose what to save"], ["commit", "take the snapshot, with a message"], ["push", "send it to GitHub"]];
    steps.forEach(([a, b], i) => {
      const y = 1.32 + i * 0.6;
      s.addShape(pres.shapes.OVAL, { x: 5.5, y, w: 0.46, h: 0.46, fill: { color: i % 2 ? C.teal : C.amber } });
      txt(s, String(i + 1), { x: 5.5, y, w: 0.46, h: 0.46, fontSize: 14, bold: true, color: "101830", align: "center", valign: "middle" });
      txt(s, a, { x: 6.15, y: y + 0.03, w: 1.0, h: 0.4, fontFace: M, fontSize: 15, bold: true, color: C.white, valign: "middle" });
      txt(s, b, { x: 7.15, y: y + 0.03, w: 2.35, h: 0.4, fontSize: 13, color: C.muted, valign: "middle" });
    });
  }

  // 7. Notebooks and Colab
  {
    const s = content("From GitHub to Colab in one edit", "Any public notebook on GitHub opens in Colab by changing the start of the URL. That is how the notebooks for the AI sessions work. In Colab, File, Save a copy in GitHub writes your changes back to your own repository. Clear outputs before committing large notebooks.");
    card(s, 0.55, 1.3, 8.9, 1.85, "url");
    txt(s, "ON GITHUB", { x: 0.8, y: 1.45, w: 3, h: 0.3, fontSize: 11, bold: true, color: C.muted, charSpacing: 2 });
    txt(s, [{ text: "github.com", options: { color: C.amber, bold: true } }, { text: "/you/repo/blob/main/notebook.ipynb", options: { color: C.text } }], { x: 0.8, y: 1.75, w: 8.4, h: 0.35, fontFace: M, fontSize: 14 });
    txt(s, "IN COLAB", { x: 0.8, y: 2.25, w: 3, h: 0.3, fontSize: 11, bold: true, color: C.muted, charSpacing: 2 });
    txt(s, [{ text: "colab.research.google.com/github", options: { color: C.teal, bold: true } }, { text: "/you/repo/blob/main/notebook.ipynb", options: { color: C.text } }], { x: 0.8, y: 2.55, w: 8.4, h: 0.35, fontFace: M, fontSize: 14 });
    const tips = [[fa.FaSave, "Save back", "File → Save a copy in GitHub"], [fa.FaMicrochip, "Free GPU", "Runtime → Change runtime type → T4 GPU"], [fa.FaBroom, "Keep it small", "Clear outputs before you commit a notebook"]];
    for (let i = 0; i < 3; i++) {
      const x = 0.55 + i * 3.03;
      await circ(s, x, 3.5, 0.6, tips[i][0], i === 1 ? C.amber : C.teal);
      txt(s, tips[i][1], { x: x + 0.75, y: 3.48, w: 2.1, h: 0.32, fontSize: 15, bold: true, color: C.white });
      txt(s, tips[i][2], { x: x + 0.75, y: 3.82, w: 2.15, h: 0.75, fontSize: 12.5, color: C.muted });
    }
  }

  // 8. Working together
  {
    const s = content("Working together: branch, pull request, merge", "When several people share a repository, don't all push to main. Make a branch, push it, open a pull request on GitHub, a collaborator reviews it, then merge. For a repository you don't own, fork it first. Merge conflicts look scary but are just two edits to the same lines; the guide shows how to fix them.");
    const st = [[fa.FaCodeBranch, "Branch", "git switch -c new-plot"], [fa.FaUpload, "Push", "git push -u origin new-plot"], [fa.FaCodePullRequest || fa.FaExchangeAlt, "Pull request", "Open it on GitHub, describe the change"], [fa.FaComments, "Review", "A teammate comments or approves"], [fa.FaCheckCircle, "Merge", "The change joins main"]];
    const w = 1.6, gap = 0.225;
    for (let i = 0; i < st.length; i++) {
      const x = 0.55 + i * (w + gap);
      await circ(s, x + (w - 0.85) / 2, 1.45, 0.85, st[i][0], i === 4 ? C.teal : C.amber);
      if (i < 4) arrow(s, x + (w + 0.85) / 2 + 0.08, 1.875, x + w + gap + (w - 0.85) / 2 - 0.08, C.muted);
      txt(s, st[i][1], { x, y: 2.45, w, h: 0.4, fontSize: 16, bold: true, color: C.white, align: "center" });
      txt(s, st[i][2], { x, y: 2.85, w, h: 0.8, fontSize: 12, color: C.muted, align: "center", fontFace: i < 2 ? M : B });
    }
    card(s, 0.55, 3.9, 8.9, 0.95, "fork");
    txt(s, [{ text: "Not your repository?  ", options: { bold: true, color: C.amber } }, { text: "Fork it on GitHub, clone your fork, and open the pull request from there. That is how you contribute to Astropy or any open-source package.", options: { color: C.text } }], { x: 0.8, y: 4.0, w: 8.4, h: 0.75, fontSize: 14, valign: "middle" });
  }

  // 9. Good habits
  {
    const s = content("Good habits", "Six rules that save pain later. The big one: never commit passwords or API tokens, because the history keeps them even after you delete the file. Big data files go elsewhere: GitHub warns at 50 MB and refuses files over 100 MB.");
    const g = [[fa.FaClock, "Commit small and often", "One idea per commit. Easier to undo."], [fa.FaPen, "Write useful messages", "Say why, not just what: \"Fix flux units in fit\"."], [fa.FaLock, "Never commit secrets", "Passwords and tokens stay in the history forever."], [fa.FaDatabase, "Keep data out", "Files over 100 MB are refused. Link to the archive."], [fa.FaEyeSlash, "Use .gitignore", "Skip outputs, caches and .DS_Store."], [fa.FaBook, "README and licence", "Say what it is and how to run it."]];
    for (let i = 0; i < 6; i++) {
      const col = i % 3, row = Math.floor(i / 3), x = 0.55 + col * 3.02, y = 1.3 + row * 1.85;
      card(s, x, y, 2.86, 1.7, g[i][1]);
      await circ(s, x + 0.2, y + 0.2, 0.55, g[i][0], i === 2 ? C.amber : C.teal);
      txt(s, g[i][1], { x: x + 0.9, y: y + 0.2, w: 1.85, h: 0.6, fontSize: 14, bold: true, color: C.white, valign: "middle" });
      txt(s, g[i][2], { x: x + 0.2, y: y + 0.9, w: 2.5, h: 0.7, fontSize: 12, color: C.muted });
    }
  }

  // 10. Hands-on
  {
    const s = content("Your turn (15 minutes)", "Students follow section 7 of the guide on the site. Walk around and help. The bonus step pairs neighbours: each opens a pull request on the other's repository. Finish with a reminder that the guide, cheat sheet and troubleshooting stay online for the whole course.");
    const st = ["Create a repository called astrosoft-practice on GitHub, with a README", "Clone it to your laptop", "Add a small script or notebook, then add, commit and push", "Edit the README on GitHub, then git pull on your laptop", "Open your notebook in Colab with the URL trick"];
    st.forEach((t, i) => {
      const y = 1.3 + i * 0.66;
      s.addShape(pres.shapes.OVAL, { x: 0.55, y, w: 0.48, h: 0.48, fill: { color: C.amber } });
      txt(s, String(i + 1), { x: 0.55, y, w: 0.48, h: 0.48, fontSize: 15, bold: true, color: "101830", align: "center", valign: "middle" });
      txt(s, t, { x: 1.2, y, w: 4.6, h: 0.5, fontSize: 14, color: C.text, valign: "middle" });
    });
    card(s, 6.15, 1.3, 3.3, 3.55, "guide");
    await circ(s, 6.4, 1.5, 0.7, fa.FaMapSigns, C.teal);
    txt(s, "Everything is on the site", { x: 6.4, y: 2.35, w: 2.9, h: 0.7, fontFace: H, fontSize: 19, bold: true, color: C.white });
    txt(s, "Step-by-step guide, cheat sheet and troubleshooting:", { x: 6.4, y: 3.05, w: 2.85, h: 0.6, fontSize: 12.5, color: C.muted });
    txt(s, "aryana-haghjoo.github.io /AstroSoft", { x: 6.4, y: 3.7, w: 2.9, h: 0.55, fontSize: 13, bold: true, color: C.teal });
    txt(s, "Bonus: open a pull request on your neighbour's repository.", { x: 6.4, y: 4.25, w: 2.9, h: 0.5, fontSize: 11.5, italic: true, color: C.amber });
  }

  await pres.writeFile({ fileName: "GitHub_Crash_Course.pptx" });
  console.log("done");
})();
