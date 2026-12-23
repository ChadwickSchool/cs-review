/* The page draws the eyes. This program asks for them once a second, and they close when it stops asking,
   however it was stopped: Control-c, kill, or kill -9. */
#include <fcntl.h>
#include <signal.h>
#include <stdlib.h>
#include <unistd.h>
static int tty;
static void bye(int s) { write(tty, "\033]777;eyes;0\007", 13); signal(s, SIG_DFL); raise(s); }
int main(void) {
  tty = open("/dev/tty", O_WRONLY | O_NOCTTY); if (tty < 0) { write(2, "Error: Can't open display\n", 26); return 1; }
  signal(SIGINT, bye); signal(SIGTERM, bye); signal(SIGHUP, bye);
  for (;;) { write(tty, "\033]777;eyes;1\007", 13); sleep(1); }
}
