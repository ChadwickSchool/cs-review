// Setting up VS Code, for the optional projects. Everything with a due date is written on the site.
const F = "```";

export const SETUP = {
  intro: "You need this only for the optional projects, 5 and 11 to 15. Everything else is written on this site. Do the steps in order. Do not go on until you see what each green box says.",
  parts: [
    { title: "Four things to install", note: "About 35 minutes. Start the downloads in Steps 2 and 3 early, and do the other steps while they run.", steps: [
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
  ],
  trouble: `| What you see | What to do |
|---|---|
| \`command not found: javac\` or \`javac is not recognized\` | Close the terminal and open a new one. If it still happens, run the Java installer again. |
| \`javac\` gives a number lower than 21 | An older Java is in front. Install version 21, open a new terminal, and check again. |
| \`bash\` is not recognized (Windows) | The terminal is not Git Bash. In VS Code, press the arrow beside the plus sign in the terminal and pick **Git Bash**. |
| \`Permission denied\` when you push | VS Code is signed in to a different GitHub account. Click the person icon at the bottom left and sign out, then push again. |
| The laptop asks for an administrator's password | The laptop is managed by someone else. Raise your hand, and share a screen with a partner today. |`,
  daily: "Then open the page of an optional project, and press **Get the project**.",
};
