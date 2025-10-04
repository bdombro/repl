A node service which watches for changes to repl.ts and runs it on changes.

Online: <https://stackblitz.com/edit/vitejs-vite-mqv4tm3h?file=repl.ts&view=editor&zenMode=1>

vs. `tsx watch --clear-screen=false repl.ts` - is more efficient because it doesn't restart the process, just re-runs the script.

vs `node --import tsx --watch repl.ts` - same reason as tsx, plus clears the screen.

vs `bun --watch repl.ts` - same reason as node
