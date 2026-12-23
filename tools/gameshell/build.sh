#!/bin/bash
# Builds the little Linux computer that runs GameShell in the page, in a work folder.
# Then snapshot.mjs starts it, makes a new game, and keeps a picture of the machine as shell/machine.bin. README.md here has the steps.
# Needs Ubuntu 24.04 (amd64) with root, about 15 minutes the first time. A Mac cannot run it: use a container or a VM.
#   bash tools/gameshell/build.sh <work folder> [teacher password]
# The teacher password is for `gsh skip`, `gsh goto`, and `gsh auto`. Only a salted hash goes into the machine. Never commit the password.
# SOLUTIONS=1 keeps the missions' auto.sh and test.sh, for testing only. Never publish a machine built that way.
set -euo pipefail
HERE=$(cd "$(dirname "$0")" && pwd); W=$(mkdir -p "$1" && cd "$1" && pwd); PASS=${2:-$(head -c 9 /dev/urandom | base64)}
GAMESHELL=https://github.com/phyver/GameShell; COMMIT=63ae309; KERNEL=6.8.0
export DEBIAN_FRONTEND=noninteractive
if [ ! -f "$W/ready" ]; then
  dpkg --add-architecture i386; sed -i 's/^Types: deb$/Types: deb deb-src/' /etc/apt/sources.list.d/ubuntu.sources; apt-get update -q
  apt-get install -y -q gcc-multilib make flex bison bc libelf-dev xz-utils cpio groff git libncurses-dev:i386 libbsd-dev:i386 linux-source-$KERNEL
  touch "$W/ready"
fi

# ---- the kernel: only what this one machine needs
if [ ! -f "$W/kernel.bin" ]; then
  cd "$W"; [ -d linux-source-$KERNEL ] || tar xf /usr/src/linux-source-$KERNEL/linux-source-$KERNEL.tar.bz2; cd linux-source-$KERNEL
  make ARCH=i386 KCONFIG_ALLCONFIG="$HERE/kernel.config" tinyconfig; make ARCH=i386 -j"$(nproc)" bzImage
  cp arch/x86/boot/bzImage "$W/kernel.bin"
fi

# ---- the emulator's BIOS, used only to start the machine here. The page starts from the picture and does not need it.
[ -f "$W/seabios.bin" ] || { git clone -q --depth 1 https://github.com/copy/v86 "$W/v86src"; cp "$W/v86src/bios/seabios.bin" "$W/v86src/bios/vgabios.bin" "$W/"; }

# ---- the programs: Ubuntu's own 32-bit packages, and three that Ubuntu no longer builds for 32 bits
PK="base-files bsdextrautils diffutils bash dash coreutils grep sed mawk findutils procps psmisc less tar gzip util-linux mount hostname ncurses-bin ncurses-base
 libc6 libc-bin libtinfo6 libncursesw6 libselinux1 libpcre2-8-0 libacl1 libattr1 libgmp10 libproc2-0 libgcc-s1 libsystemd0 libcap2 liblzma5 libzstd1
 liblz4-1 libgcrypt20 libgpg-error0 libcrypt1 libblkid1 libmount1 libsmartcols1 libuuid1 libudev1 libcap-ng0 libssl3t64 zlib1g libbsd0 libmd0 libaudit1 libpam0g"
mkdir -p "$W/deb" "$W/src"; cd "$W/deb"
for p in $PK; do ls "${p}"_* >/dev/null 2>&1 || apt-get download -q "$p:i386" 2>/dev/null || apt-get download -q "$p" ; done
cd "$W/src"; ls -d nano-* tree-* bsdmainutils-* >/dev/null 2>&1 || apt-get source -q nano tree bsdmainutils
ls -d coreutils-* >/dev/null 2>&1 || apt-get source -q coreutils
[ -x nano ] || { (cd nano-*/ && ./configure --host=i686-linux-gnu CC="gcc -m32" --disable-nls --disable-libmagic --disable-speller --disable-browser >/dev/null && make -s -j"$(nproc)" MAKEINFO=true >/dev/null); cp nano-*/src/nano nano; }
[ -x tree ] || { gcc -m32 -O2 -DLINUX -D_LARGEFILE64_SOURCE -D_FILE_OFFSET_BITS=64 -o tree tree-*/*.c; }
[ -x cal ] || { (cd bsdmainutils-*/ && if [ -f debian/patches/series ] && [ ! -d .pc ]; then while read -r x; do case $x in ''|'#'*) ;; *) patch -s -p1 < "debian/patches/$x";; esac; done < debian/patches/series; mkdir .pc; fi); cd bsdmainutils-*/usr.bin/ncal; gcc -m32 -O2 -D_GNU_SOURCE -DD_MD_ORDER=D_FMT -include bsd/stdlib.h -I../../lib/libcalendar -I. -o "$W/src/cal" ncal.c calendar.c easter.c -lbsd -lncursesw -ltinfo; cd "$W/src"; }
# Ubuntu's sort and sha1sum bring in OpenSSL, which makes every start of them slow. The game starts sha1sum for each thing it signs.
[ -x sha1sum ] || { (cd coreutils-*/ && FORCE_UNSAFE_CONFIGURE=1 ./configure --host=i686-linux-gnu CC="gcc -m32" --disable-nls --with-openssl=no --without-selinux --disable-acl --disable-xattr --without-libgmp >/dev/null 2>&1 && make -s -j"$(nproc)" MAKEINFO=true all >/dev/null 2>&1 || [ -x src/sort ]); cp coreutils-*/src/{sort,sha1sum,md5sum,ls,cp,mv,rm} .; }
# Ubuntu's 32-bit mawk gives random numbers below zero, and ignores the seed that makes one student's game differ from another's.
ls -d mawk-* >/dev/null 2>&1 || apt-get source -q mawk
[ -x mawk ] || { (cd mawk-*/ && ./configure --host=i686-linux-gnu CC="gcc -m32" --enable-builtin-srand >/dev/null 2>&1 && make -s >/dev/null 2>&1); cp mawk-*/mawk .; }
[ -x xeyes ] || gcc -m32 -O2 -o xeyes "$HERE/xeyes.c" 2>/dev/null

R=$W/root; rm -rf "$R"; mkdir -p "$R"/{usr/{bin,sbin,lib},proc,sys,dev,run,tmp,root,home/player,etc}
for l in bin sbin lib; do ln -s usr/$l "$R/$l"; done
for d in "$W"/deb/*.deb; do dpkg-deb --fsys-tarfile "$d" | tar -x -C "$R" --keep-directory-symlink; done
install -s nano tree cal xeyes sort sha1sum md5sum ls cp mv rm mawk "$R/usr/bin/"; ln -s cal "$R/usr/bin/ncal"; ln -sf mawk "$R/usr/bin/awk"; ln -sf dash "$R/usr/bin/sh"
printf 'root:x:0:0:root:/root:/bin/bash\nplayer:x:1000:1000:Player:/home/player:/bin/bash\n' > "$R/etc/passwd"; printf 'root:x:0:\ntty:x:5:\nplayer:x:1000:\n' > "$R/etc/group"
cp /usr/share/zoneinfo/America/Los_Angeles "$R/etc/localtime"

# ---- the manual, laid out once here
M=$R/usr/share/man; mkdir -p "$W/ready-man"; rm -f "$W/ready-man/"*
page() { groff -Tutf8 -P-c -t -mandoc -rLL=78n -rLT=78n -Dutf8 2>/dev/null | cat -s | gzip -9n > "$W/ready-man/$1.gz"; }
for c in ls pwd rm mv cp mkdir rmdir touch cat head tail tr wc sort uniq cut paste seq echo printf date sleep chmod sha1sum tac nl tee yes grep sed mawk find xargs ps kill pgrep pkill top pstree killall less tar gzip clear bash dash; do
  f=$(ls "$M"/man1/$c.1.gz 2>/dev/null | head -1); if [ -n "$f" ] && [ -s "$f" ]; then zcat -f "$f" | page $c; else echo "no manual page: $c"; fi; done
page nano < "$W"/src/nano-*/doc/nano.1; page tree < "$W"/src/tree-*/doc/tree.1; page cal < "$W"/src/bsdmainutils-*/usr.bin/ncal/ncal.1
ln -sf mawk.gz "$W/ready-man/awk.gz"

# ---- GameShell, as its authors package it: English only, no answers
cd "$W"; [ -d GameShell ] || git clone -q $GAMESHELL GameShell; (cd GameShell && git checkout -q $COMMIT && git clean -fdxq)
page gsh < "$(ls GameShell/man/man*/gsh.* GameShell/man/gsh.* 2>/dev/null | head -1)"
rm -rf pack; mkdir pack; (cd GameShell && bash utils/gameshell_archive.sh -L "" -z -p "$PASS" ${SOLUTIONS:+-a -t} -N "$W/pack/gameshell" >/dev/null)
tar xzf pack/gameshell.tgz -C "$R/home/player"
cp -r "$HERE/overlay/." "$R/"; for f in _gsh_save random_string RANDOM; do mv "$R/usr/local/lib/site/$f" "$R/home/player/gameshell/scripts/$f"; done
[ -z "${SOLUTIONS:-}" ] || touch "$R/etc/testing"
# Changes to GameShell, for speed, and three repairs. Every program it starts costs about a fiftieth of a second in a browser.
(cd "$R/home/player/gameshell"
 rm scripts/seq scripts/mktemp        # it brings its own, written in shell, for systems without them. This one has them
 echo ':' > lib/bin_test.sh            # a check of the system, made at every start. The build made it
 printf '#!/bin/sh\nexec readlink -m "$1"\n' > scripts/readlink-f
 sed -i '1a . gsh_gettext.sh' scripts/pager   # it forgot this line. Without the gettext program, pages then open in more, not less
 sed -i 's/^\( *\)rm -f "$env_before" "$env_after"$/\1[ -z "$env_before" ] || rm -f "$env_before" "$env_after"/' lib/gsh.sh   # it asked to remove files with no name
 sed -i 's/jobs -p | xargs kill$/jobs -p | xargs -r kill 2>\/dev\/null/' missions/processes/01_ps_kill/spell.sh   # it printed how to use kill in the middle of the game
 # The products have to be answered in 10 seconds, and the check itself used up most of them
 sed -i 's/question="$(echo "$line" | cut -d"|" -f1)"/question=${line%%|*}/; s/result="$(echo "$line" | cut -d"|" -f2)"/result=${line#*|}/' missions/stdin_stdout_stderr/0[12]_*/check.sh
 (cd scripts && awk -f wcwidth.awk -f create_boxes_data.awk ../lib/boxes.db > boxes-data.awk)   # it made this again for every box it drew
 sed -i 's/$(basename "$FILENAME")/${FILENAME##*\/}/' lib/mission_source.sh
 cat >> lib/gshrc <<'G'

# The site: these run many times for each command a student types, so each is one program here and not five.
_gsh_pcm() { awk '/^#/ {next}   $2=="START" {m=$1} $2=="CHECK_OK" {m=$1+1} END {if (m == "") {print 1; exit 1} print m}' "$GSH_CONFIG/missions.log"; }
readlink-f() { readlink -m "$1"; }
textdomainname() { :; }   # which translation to use. There is only English
missiondir() { local d; d=$(awk -v n="$1" '/^[ \t]*[#!]/ {next} /^$/ {next} {N++} N==n {print; exit}' "$GSH_CONFIG/index.idx"); [ -n "$d" ] && readlink -f "$GSH_MISSIONS/$d"; }
G
)
[ -n "${SOLUTIONS:-}" ] || ! find "$R/home/player/gameshell/missions" -name auto.sh -o -name test.sh | grep .

rm -rf "$R"/usr/share/{doc,man,info,locale,lintian,bash-completion,bug,common-licenses,menu,gdb,zsh,readline,debianutils,base-files} "$R"/usr/lib/{systemd,udev,locale/[!C]*,tmpfiles.d,sysctl.d} "$R"/etc/{cron*,init.d,default,skel,update-motd.d,systemd,apt}
rm -rf "$R"/usr/lib/i386-linux-gnu/{gconv,perl*,ossl-modules,engines-3,audit}; # Programs no mission and no student needs
(cd "$R/usr/sbin" && ls | xargs rm -rf); (cd "$R/usr/bin" && rm -f localedef lsblk lscpu lsmem lsns lslocks lslogins lsipc lsirq dir vdir gencat iconv ldd pldd tzselect zdump bashbug infocmp tic toe tset localectl mcookie wdctl \
  prlimit choom chrt ionice taskset partx utmpdump unshare nsenter ipcmk ipcrm ipcs setarch linux32 linux64 i386 x86_64 uname26 script scriptlive scriptreplay su peekfd prtstat pslog slabtop fincore fallocate b2sum sha224sum sha256sum sha384sum sha512sum dmesg umount findmnt mountpoint tar.static)
rm -f "$R"/usr/lib/i386-linux-gnu/{libssl.so*,libcrypto.so*,libpam*,libaudit*,libudev*}
mkdir -p "$M/ready"; cp -a "$W/ready-man/." "$M/ready/"
find "$R" -type f \( -perm /111 -o -name '*.so*' \) -exec sh -c 'file -b "$1" | grep -q ELF && strip --strip-unneeded "$1" 2>/dev/null' _ {} \; || true
chown -R 0:0 "$R"; chown -R 1000:1000 "$R/home/player"; chmod 1777 "$R/tmp"
mknod -m 600 "$R/dev/console" c 5 1; mknod -m 666 "$R/dev/null" c 1 3
du -sh "$R"
(cd "$R" && find . -print0 | cpio -0 -o -H newc --quiet) | gzip -6n > "$W/disk.bin"
(cd "$W/deb" && ls *.deb | sed 's/_i386.deb//; s/%3a/:/; s/_/ /') > "$W/packages.txt"; { ls -d "$W"/src/*.dsc | xargs -n1 basename | sed 's/.dsc//; s/_/ /'; echo "linux-source-$KERNEL $(dpkg-query -W -f '${Version}' linux-source-$KERNEL)"; echo "GameShell $COMMIT"; } >> "$W/packages.txt"
ls -la "$W/disk.bin" "$W/kernel.bin"
