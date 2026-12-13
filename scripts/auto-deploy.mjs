// Serves the production build on this machine and redeploys it when origin/main changes.
// Run it from the project root: node scripts/auto-deploy.mjs
import { spawn, spawnSync } from "node:child_process";
import { cpSync, existsSync, rmSync } from "node:fs";
import path from "node:path";

const PORT = process.env.PORT || "3001";
const CHECK_EVERY_MS = 30_000;
const BUILD = ".next";
const BACKUP = ".next-previous";

const log = (message) => console.log(`[deploy ${new Date().toLocaleTimeString()}] ${message}`);
const run = (command) => spawnSync(command, { shell: true, stdio: "inherit" }).status === 0;
const git = (args) => spawnSync("git", args, { encoding: "utf8" }).stdout.trim();

// The dev server's folder and the build cache are not part of a production build.
const isBuildOutput = (file) => !["dev", "cache"].includes(path.relative(BUILD, file).split(path.sep)[0]);

let server;

const startServer = () => {
  server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", PORT], {
    stdio: "inherit",
    env: { ...process.env, INTERNAL_ORIGIN: `http://localhost:${PORT}` },
  });
};

const stopServer = async () => {
  if (!server || server.exitCode !== null) return;
  const stopped = new Promise((resolve) => server.once("exit", resolve));
  server.kill();
  await stopped;
};

/** Builds the checked-out code. A failed build puts the previous one back. */
const buildAndStart = async () => {
  await stopServer();
  rmSync(BACKUP, { recursive: true, force: true });
  if (existsSync(path.join(BUILD, "BUILD_ID"))) cpSync(BUILD, BACKUP, { recursive: true, filter: isBuildOutput });

  if (run("npm run build")) {
    log("Build succeeded. Starting the new version.");
  } else if (existsSync(BACKUP)) {
    cpSync(BACKUP, BUILD, { recursive: true, force: true });
    log("BUILD FAILED. Serving the previous version.");
  } else {
    log("BUILD FAILED and there is no previous version to serve.");
    return;
  }
  startServer();
};

const deploy = async (from, to) => {
  if (!run("git pull --ff-only origin main")) {
    log("Could not pull (local changes or diverged history). Keeping the current version.");
    return;
  }
  if (git(["diff", "--name-only", from, to, "--", "package-lock.json"])) {
    await stopServer();
    if (!run("npm install --no-save --no-audit --no-fund")) log("Dependency install failed.");
  }
  await buildAndStart();
};

let deployed = git(["rev-parse", "HEAD"]);
await buildAndStart();
log(`Watching origin/main every ${CHECK_EVERY_MS / 1000}s. Live on port ${PORT}.`);

for (;;) {
  await new Promise((resolve) => setTimeout(resolve, CHECK_EVERY_MS));
  if (!run("git fetch --quiet origin main")) continue;
  const latest = git(["rev-parse", "origin/main"]);
  if (latest === deployed) continue;
  log(`New commit ${latest.slice(0, 7)}. Deploying.`);
  await deploy(deployed, latest);
  // Recorded even after a failure, so a broken commit is tried once and not in a loop.
  deployed = latest;
}
