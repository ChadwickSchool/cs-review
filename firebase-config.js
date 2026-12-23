// Paste the config object from Firebase console > Project settings > Your apps > Web app (SETUP.md, step 6).
// While this is null the site runs in demo mode: no real sign-in, and progress is kept in the browser.
// These values are not secrets: every Firebase web app ships them to the browser. firestore.rules is what protects the data.
// Use a Firebase project made for Chadwick. Do not paste the Sierra Canyon project's values: the two schools' student
// records must stay apart.
// Your web app's Firebase configuration
export const firebaseConfig = {
  apiKey: "AIzaSyDBjNXd-L9kEgv0ytxsMEjtwPtvY23oe0g",
  authDomain: "chadwick-cs-review.firebaseapp.com",
  projectId: "chadwick-cs-review",
  storageBucket: "chadwick-cs-review.firebasestorage.app",
  messagingSenderId: "78515475711",
  appId: "1:78515475711:web:bf6f7b387dc44b9b6ce8ca",
};

// GitHub account numbers (not usernames) that see the Class view. 5401810 is @jd12.
// The same number is in firestore.rules, which is what actually grants teacher access.
export const teacherGithubIds = ["5401810"];
export const teacherName = "Mr. DeVaughn-Brown";

export const firebaseSdk = "./vendor/firebase.js";
