# Refresh ends the program in an open terminal

**What happens** (tried with a Bridge by itself, 2026-12-23: its program stopped as the connection closed). A terminal in the room, or on the page of your
computers, is a connection to the Bridge on that computer. When the page goes, the Bridge lets the program go: SIGHUP,
and SIGKILL if it is still there after about two seconds (NSWP `packages/bridge/src/pty.ts`). After a refresh the terminal
hangs where it was, with a new program in it. Only a Bridge started with `--tmux` keeps the program. Nothing seen so far
tells the page which kind of Bridge it is talking to.

So a press on Refresh ends somebody's program.

**Done about it.** The page no longer loads a newer version by itself while a terminal is open (`running`,
`src/walk/computers.ts`): it says there is one, and leaves the press to them.

A world its owner is building, with terminals brought from home, has the same from the kit itself. And the page around
the room is left alone at a press while a terminal is open in the window of your computers (`mayRenew`, `src/shell/menu.ts`).

**Still open.**

- The press itself. The proper mend is most likely in the Bridge: keep a program for some minutes when its page goes, so
  that the page can take it up again. Until then the kit's question before Refresh says that a program may end.
