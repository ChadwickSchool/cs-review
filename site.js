// The school's own settings, in one place. The rest of the site reads them from here.
export const site = {
  school: "Chadwick School",
  name: "CS Review",
  // Every student sign-in made from a roster starts with this password. At first sign-in the site makes the student choose
  // their own and will not accept this one. It is not a secret (this repo is public), so have students sign in once early.
  firstPassword: "godolphins",
  // Used only in demo mode and as the example in the sign-in box. example.org can never belong to a real student.
  demoDomain: "example.org",
  // The server that compiles and runs code from the editor: the Service URL from algs-grader/server/deploy.sh. While it is
  // empty, students can write and save, and the Check buttons say that running is not turned on yet.
  runner: "https://cs-runner-78515475711.us-west1.run.app",
};
