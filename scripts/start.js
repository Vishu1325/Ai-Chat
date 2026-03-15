const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const rootDir = path.join(__dirname, "..");

function run(cmd, args, cwd = rootDir) {
  const result = spawnSync(cmd, args, {
    cwd,
    stdio: "inherit",
    shell: process.platform === "win32",
  });
  if (result.error) return { ok: false, code: 1, error: result.error };
  return { ok: result.status === 0, code: result.status ?? 1 };
}

function exists(...p) {
  return fs.existsSync(path.join(rootDir, ...p));
}

const skipBootstrap = process.env.SKIP_BOOTSTRAP === "1";
const skipClientBuild = process.env.SKIP_CLIENT_BUILD === "1";

// Ensure a local .env exists (never committed; see .gitignore).
const envPath = path.join(rootDir, ".env");
const envExamplePath = path.join(rootDir, ".env.example");
if (!fs.existsSync(envPath) && fs.existsSync(envExamplePath)) {
  fs.copyFileSync(envExamplePath, envPath);
  console.log("Created .env from .env.example (add OPENAI_API_KEY to enable AI replies).");
}

// Make `npm start` work from a fresh clone:
// - installs root deps if missing
// - installs/builds React client if missing
if (!skipBootstrap) {
  const hasExpress = exists("node_modules", "express");
  if (!hasExpress) {
    console.log("Root dependencies not found. Running `npm install`…");
    const install = run("npm", ["install"]);
    if (!install.ok) process.exit(install.code);
  }

  if (!skipClientBuild) {
    const ensure = run("node", ["scripts/ensure-client-build.js"]);
    if (!ensure.ok) process.exit(ensure.code);
  }
}

const server = run("node", ["src/index.js"]);
process.exit(server.code);
