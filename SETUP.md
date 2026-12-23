# Setup: GitHub Pages and Firebase

Until step 7 the site runs in **demo mode**: a pretend sign-in, with progress kept in the browser. Steps 2 to 8 take about 20 minutes, and nothing costs money.

**Make a new Firebase project. Do not reuse the Sierra Canyon one.** These are two schools' student records.

## 1. Pages

Repo **Settings > Pages**: Source **Deploy from a branch**, branch `main`, folder `/ (root)`, **Save**. The site is at `https://chadwickschool.github.io/cs-review/` in a minute or two, with a yellow demo band.

If Pages is missing, an organization owner turns it on in the organization's **Settings > Member privileges > Pages creation**.

## 2. The Firebase project

1. `console.firebase.google.com`, **Create a project**, name `chadwick-cs-review`, Google Analytics off.
2. **Authentication > Get started > Sign-in method**. Turn on **Email/Password** (the first switch only).
3. Turn on **GitHub**. It shows a callback URL. Copy it, and leave the tab open.

## 3. The GitHub sign-in app

1. `https://github.com/organizations/ChadwickSchool/settings/applications`, **New OAuth App**. This needs an organization owner. If you are not one, use your own **Settings > Developer settings > OAuth Apps**.
2. Name `CS Review`. Homepage `https://chadwickschool.github.io/cs-review/`. Callback: the URL from Firebase. If there is an **Expire user access tokens** box, uncheck it.
3. **Register**, then **Generate a new client secret**. Paste the Client ID and the secret into Firebase's GitHub provider, and **Save**.

## 4. Allow the site

- **Authentication > Settings > Authorized domains > Add domain**: `chadwickschool.github.io`
- **Authentication > Settings > User account linking**: **Create multiple accounts for each identity provider**. A student can then use GitHub and email for the same record.

## 5. The database

1. **Firestore Database > Create database**, production mode, location `us-west2 (Los Angeles)`.
2. **Rules**: replace everything with `firestore.rules`, then **Publish**. Do this again whenever that file changes.

The rules give the teacher role to GitHub account number `5401810` (@jd12).

## 6. The web app config

Gear icon, **Project settings > General > Your apps**, the `</>` button. Nickname `CS Review`, no Hosting. Copy the `firebaseConfig = { ... }` object.

## 7. Paste it in

In `firebase-config.js`, replace `null` in `export const firebaseConfig = null;` with the object. Commit and push. No build is needed for this file.

*You should see* **Sign in with GitHub** and no yellow band.

## 8. The rosters

Sign in as @jd12, pick the course at the top, and open **Class**. Paste one student per line under **Students to add**:

```
Name in class, school email
Name in class, school email, github-username
```

- A student with a GitHub username on the line signs in with GitHub. Anyone else uses the school email and the first password in `site.js`, and must choose a new one the first time.
- A student who signs in with GitHub before being added shows under **Waiting to be added**. Press **Add**. On setup day this is the easiest way for the whole class.
- Until a student chooses a password, anyone who knows the email and the first password can sign in as them. Have email students sign in the day you add them.

## 8b. The server that runs code

The editor needs it. It is in the private `algs-grader` project, and `server/README.md` there has the steps: about 15 minutes, once. It needs billing turned on for the Firebase project (the Blaze plan). Then put its address in `site.js` as `runner`, run `npm run build`, commit, and push. Publish `firestore.rules` again too: student work has its own rules.

The Python for AI assignments and GameShell do not need this server. They run in the student's browser.

## 9. Before setup day

- `ChadwickSchool/ap-csa-crawler` must be public, with **Settings > Template repository** checked. The Setup page links to it.
- Do the Setup page once on a school laptop, start to finish, to see whether installs are allowed.

## 10. Before the first Post AP I project

Each of the twelve project repositories needs **Settings > Template repository** checked. **Get the project** on a project page opens GitHub's new repository form with that template picked, so a student's copy is private and has none of the old history.

## If something breaks

| What you see | Cause |
|---|---|
| `auth/unauthorized-domain` | Step 4 |
| GitHub says the redirect URI is not associated | Step 3: the callback URL does not match |
| Signed in, but nothing saves, or **Could not load the class** | Step 5: the rules are not published |
| Every email sign-in fails | Step 2: Email/Password is off |
| Reset emails never arrive | School email is filtering them. Ask IT to allow `noreply@` your project's `firebaseapp.com` address |
