# What is in the GameShell computer

`machine.bin` is a small Linux computer with GameShell installed. The programs in it are free software, under their own licenses.

- **GameShell**, by Pierre Hyvernat, Rodolphe Lepigre, and others at the Université Savoie Mont Blanc: https://github.com/phyver/GameShell, commit `63ae309`, GNU GPL version 3. We changed it on December 23, 2026. Every change is in `tools/gameshell/build.sh` in this repository, and in the files beside it.
- **Linux** 6.8, GNU GPL version 2, from Ubuntu 24.04's source, with the settings in `tools/gameshell/kernel.config`.
- **The other programs**, from Ubuntu 24.04. `packages.txt` has the name and version of each. Source for any of them: https://packages.ubuntu.com/source/noble/, or `apt-get source <name>` on Ubuntu 24.04.
- **v86**, the emulator, BSD 2-Clause: https://github.com/copy/v86. `v86.wasm` and `vendor/v86.js` are version 0.5.494.
- **xterm.js**, the terminal, MIT: https://github.com/xtermjs/xterm.js. `vendor/xterm.js` and `xterm.css`.

`tools/gameshell/README.md` says how to build it all again.
