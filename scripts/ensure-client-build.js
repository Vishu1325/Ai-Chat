const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const shouldSkip = process.env.SKIP_CLIENT_BUILD === "1";
if (shouldSkip) process.exit(0);

const rootDir = path.join(__dirname, "..");
const distIndex = path.join(rootDir, "client", "dist", "index.html");
const clientNodeModules = path.join(rootDir, "client", "node_modules");
const clientViteBin = path.join(
  rootDir,
  "client",
  "node_modules",
  ".bin",
  process.platform === "win32" ? "vite.cmd" : "vite",
);

const force = process.env.FORCE_CLIENT_BUILD === "1";
const hasBuild = fs.existsSync(distIndex);

if (hasBuild && !force) process.exit(0);

console.log(
  hasBuild
    ? "FORCE_CLIENT_BUILD=1 set. Rebuilding React client…"
    : "React client build not found. Building…",
);

function runNpm(args, cwd) {
  return spawnSync("npm", args, {
    cwd,
    stdio: "inherit",
    shell: process.platform === "win32",
  });
}

if (!fs.existsSync(clientNodeModules) || !fs.existsSync(clientViteBin)) {
  console.log("Installing frontend dependencies (client/)…");
  const install = runNpm(["--prefix", "client", "install"], rootDir);
  if (install.error) {
    console.warn("Failed to run npm install for client/:", install.error.message);
  } else if (install.status !== 0) {
    console.warn("Frontend dependency install failed (client/).");
    if (process.env.FAIL_ON_BUILD_ERROR === "1") process.exit(install.status || 1);
    process.exit(0);
  }
}

const result = runNpm(["--prefix", "client", "run", "build"], rootDir);

if (result.error) {
  console.warn("Failed to run npm build for client/:", result.error.message);
  if (process.env.FAIL_ON_BUILD_ERROR === "1") process.exit(1);
  process.exit(0);
}

if (result.status === 0) {
  console.log("React client build complete.");
  process.exit(0);
}

console.warn(
  "React client build failed. The server will still run using the fallback UI at http://localhost:3000.",
);
if (process.env.FAIL_ON_BUILD_ERROR === "1") process.exit(result.status || 1);
process.exit(0);
