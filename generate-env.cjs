const fs = require("fs");
const { execSync } = require("child_process");
const path = require("path");

function run(cmd) {
  return execSync(cmd).toString().trim();
}

const pkg = JSON.parse(
  fs.readFileSync(path.resolve(process.cwd(), "package.json"), "utf-8")
);

const version = pkg.version || "0.0.0";

const date = new Date();
const wibDate = new Intl.DateTimeFormat("id-ID", {
  timeZone: "Asia/Jakarta",
  dateStyle: "short",
  timeStyle: "medium",
}).format(date);

const buildDate = `${wibDate} WIB`;

let commitHash = "UNKNOWN";
let commitAuthor = "UNKNOWN";
let commitDate = "UNKNOWN";
let branchName = "UNKNOWN";

try {
  commitHash = run("git rev-parse HEAD");
  commitAuthor = run("git log -1 --pretty=format:'%an'");
  commitDate = run("git log -1 --pretty=format:'%ad'");
  branchName = run("git rev-parse --abbrev-ref HEAD");
} catch (error) {
  console.warn(
    "Warning: Cannot read git data. Maybe running in non-git environment"
  );
}

const content = `
VITE_APP_VERSION=${version}
VITE_BUILD_DATE=${buildDate}
VITE_GIT_COMMIT_HASH=${commitHash}
VITE_GIT_COMMIT_AUTHOR=${commitAuthor}
VITE_GIT_COMMIT_DATE=${commitDate}
VITE_GIT_BRANCH=${branchName}
`;

fs.writeFileSync(".env", content);

console.log("Generated build env:");
console.table({
  version,
  buildDate,
  commitHash,
  commitAuthor,
  commitDate,
  branchName,
});
