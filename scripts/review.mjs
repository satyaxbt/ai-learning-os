import { resolve } from "node:path";
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
const child = spawn(
  process.execPath,
  [
    createRequire(import.meta.url).resolve("next/dist/bin/next"),
    "dev",
    "-H",
    "127.0.0.1",
    ...process.argv.slice(2),
  ],
  {
    env: {
      ...process.env,
      NURAI_REVIEW: "1",
      NURAI_REVIEW_DIR: resolve(".review"),
    },
    stdio: "inherit",
  },
);
child.on("exit", (code) => process.exit(code ?? 1));
