// The Setup page (AP CSA): GitHub, Java, Git, and VS Code, then the student's own copy of the crawler.
// Part 1 is Wed 1/6 (35 minutes). Part 2 is the start of Thu 1/7. TEMPLATE is the public template repository.
const ORG = "ChadwickSchool", TEMPLATE = "ap-csa-crawler", REPO = "csa-crawler", TEACHER = "jd12";
const F = "```";

export const SETUP = {
  intro: "**Post AP I: do Part 1 only**, then open the [Projects](#projects) page. **AP CSA:** do both parts. By the end, your laptop can run Java, and you have your own copy of the dungeon crawler on GitHub. Do the steps in order. Do not go on until you see what each green box says.",
  parts: [
    { title: "Part 1 · Wednesday 1/6 · everyone", note: "35 minutes. Start the downloads in Steps 2 and 3 early, and do the other steps while they run.", steps: [
      { title: "GitHub account",
        both: `Go to [github.com](https://github.com). If you have an account, sign in. If not, press **Sign up**.

- Use an email you will still have after high school.
- Pick a username you would show a college. It appears on your work.
- Save the password where you can find it tomorrow.

Then come back to this site and press **Sign in with GitHub** on the first page. That sends your username to the class list.`,
        see: "Your username in the top corner of github.com, and either the class home page or a note that your request was sent on this site." },
      { title: "Java 21",
        both: "Go to [adoptium.net](https://adoptium.net/temurin/releases/?version=21) and pick version **21** and the **JDK**, not the JRE.",
        mac: "- Open the Apple menu, **About This Mac**. If it says Apple M1, M2, or any other M chip, choose **aarch64**. If it says Intel, choose **x64**.\n- Download the **.pkg** file, open it, and press Continue until it finishes.",
        win: "- Choose **x64** and download the **.msi** file.\n- Open it. When it lists features, turn on **Set JAVA_HOME variable**. Leave **Add to PATH** on.",
        after: `Open a new terminal (Mac: the **Terminal** app. Windows: **Command Prompt**) and type:\n\n${F}\njavac -version\n${F}`,
        see: "`javac 21` followed by a dot and more numbers." },
      { title: "Git",
        mac: `In the Terminal app, type:\n\n${F}\nxcode-select --install\n${F}\n\nPress **Install** in the window that opens. This can take 10 minutes. If it says the tools are already installed, go on.`,
        win: "- Go to [git-scm.com/download/win](https://git-scm.com/download/win) and download the 64-bit setup.\n- Press Next on every screen. The choices already made are fine.\n- This also installs **Git Bash**, the terminal used for the rest of the year.",
        after: `Open a new terminal (Mac: Terminal. Windows: **Git Bash**, from the Start menu) and type these, with your own name and your GitHub email:\n\n${F}\ngit --version\ngit config --global user.name "Your Name"\ngit config --global user.email "you@example.com"\ngit config --global init.defaultBranch main\n${F}`,
        see: "`git version` and a number after the first line. The other three print nothing, and that is right." },
      { title: "VS Code",
        both: "Go to [code.visualstudio.com](https://code.visualstudio.com) and download it.",
        mac: "Open the download, and drag **Visual Studio Code** into your **Applications** folder. Open it from there, not from Downloads.",
        win: "Run the installer and leave **Add to PATH** checked. Then, in VS Code, press Ctrl+Shift+P, type **Terminal: Select Default Profile**, and pick **Git Bash**.",
        after: "In VS Code, click the Extensions icon on the left edge (four squares). Search for **Extension Pack for Java**, the one by Microsoft, and press **Install**.",
        see: "**Extension Pack for Java** in the list of installed extensions." },
    ] },
    { title: "Part 2 · Thursday 1/7 · AP CSA", note: "About 20 minutes at the start of class. If Part 1 went quickly, go on to this today.", steps: [
      { title: "Your own copy of the crawler",
        both: `Open [this link](https://github.com/new?template_owner=${ORG}&template_name=${TEMPLATE}&name=${REPO}&visibility=private) while signed in to GitHub. It starts a new repository from the class template.

- Owner: you.
- Repository name: \`${REPO}\`
- Choose **Private**, then press **Create repository**.

On the new page, open **Settings**, then **Collaborators**, then **Add people**, and add \`${TEACHER}\`. That lets your work be read and graded.`,
        see: `A page at \`github.com/your-username/${REPO}\` with folders named \`src\`, \`given\`, \`my\`, and \`scripts\`.` },
      { title: "Clone it to your laptop",
        both: `Make a folder for this class that is **not** inside iCloud, OneDrive, or Google Drive. Your home folder is fine. Those services move files while Git is using them.

In VS Code:

1. Open the Command Palette: Cmd+Shift+P on a Mac, Ctrl+Shift+P on Windows.
2. Type **Git: Clone** and press Enter, then **Clone from GitHub**. Sign in when the browser asks.
3. Pick \`${REPO}\`, then pick your class folder.
4. Press **Open**, and then **Yes, I trust the authors**.`,
        see: "The folder `src` in the left panel, with a folder named `mine` inside it." },
      { title: "Run the game",
        both: `In VS Code, open **Terminal**, **New Terminal**. Type:\n\n${F}\nbash scripts/play.sh --text\n${F}\n\nType \`d\` and Enter to walk right. Type \`quit\` and Enter to stop. For the version with pictures, leave off \`--text\`.`,
        see: "A map made of letters and symbols, and it changes when you move." },
      { title: "Your branch",
        both: `Your work goes on a branch named \`classes\`. The branch \`main\` stays as it is until a pull request. In the same terminal, type these one at a time:\n\n${F}\ngit switch -c classes\ngit push -u origin classes\nbash scripts/check.sh Quest18\n${F}`,
        see: "`not started` next to Quest 18. That is right: Quest 18 is what you write next, on the [Quests](#quests) page." },
    ] },
  ],
  trouble: `| What you see | What to do |
|---|---|
| \`command not found: javac\` or \`javac is not recognized\` | Close the terminal and open a new one. If it still happens, run the Java installer again. |
| \`javac\` gives a number lower than 21 | An older Java is in front. Install version 21, open a new terminal, and check again. |
| \`bash\` is not recognized (Windows) | The terminal is not Git Bash. In VS Code, press the arrow beside the plus sign in the terminal and pick **Git Bash**. |
| \`No such file or directory\` for \`scripts/play.sh\` | VS Code is open on the wrong folder. Use **File**, **Open Folder**, and pick \`${REPO}\`. |
| \`Permission denied\` when you push | VS Code is signed in to a different GitHub account. Click the person icon at the bottom left and sign out, then push again. |
| The laptop asks for an administrator's password | The laptop is managed by someone else. Raise your hand, and share a screen with a partner today. |`,
  daily: `${F}\ngit status\n${F}\n\n*You should see* \`On branch classes\`. Work, run the checker, and at the end of class:\n\n${F}\ngit add .\ngit commit -m "Quest 18: constructor and getters"\ngit push\n${F}\n\nRefresh your repository's page on GitHub, pick the \`classes\` branch, and look for your commit. If it is not there, it was not pushed.`,
};
