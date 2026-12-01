#!/usr/bin/env node

const { spawn } = require("child_process");
const path = require("path");

// The real work happens in the bash script next to this file.
// macOS and Linux have bash built in. On Windows, run from Git Bash or WSL.
const scriptPath = path.join(__dirname, "typespark");
const child = spawn("bash", [scriptPath], {
  stdio: "inherit",
});

child.on("error", (err) => {
  if (err.code === "ENOENT") {
    console.error(
      "Typespark needs bash. On Windows, run it from Git Bash or WSL."
    );
  } else {
    console.error(err.message);
  }
  process.exit(1);
});

child.on("exit", (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
  } else {
    process.exit(code ?? 1);
  }
});
