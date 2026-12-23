# The computer that runs GameShell

GameShell needs a real shell, so the page runs a small Linux computer in the student's browser. `shell/machine.bin` is a picture of it, taken with a new game open. Nothing here has to be built again unless you want to change the game.

## To build it again

On Ubuntu 24.04, 64-bit Intel or AMD, as root. A Mac cannot do it directly. The first time takes about 15 minutes.

```
npm install
bash tools/gameshell/build.sh /tmp/gs 'the teacher password'
node tools/gameshell/snapshot.mjs /tmp/gs shell course/gameshell/machine.js
cp /tmp/gs/packages.txt shell/packages.txt
npm run build
```

Commit `shell/`, `course/gameshell/machine.js`, `app.bundle.js`, and `bundle/` together. **Never commit the password.** Only a salted hash of it is in the machine.

`vendor/v86.js` and `shell/v86.wasm` must be the version of v86 that took the picture (0.5.494). If you change one, change all three.

## What is where

| File | What it is |
|---|---|
| `build.sh` | the kernel, the programs, the manual pages, GameShell, and our changes to it |
| `overlay/usr/local/lib/site/agent` | listens to the page: starts a new or saved game, sets the clock |
| `overlay/usr/local/lib/site/saver` | packs the game when GameShell asks to save |
| `xeyes.c` | the page draws the eyes, because there is no desktop |
| `snapshot.mjs`, `machine.mjs` | start the machine in Node and take the picture |

## To test it

`node tools/e2e-gameshell.mjs` tests opening, saving, and the teacher's pages. With a walkthrough file it also plays the missions, typing each command. The walkthrough has every answer, so it is not in this repository.
