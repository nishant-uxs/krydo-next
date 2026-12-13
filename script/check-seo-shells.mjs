/**
 * Fail CI when the production build is missing a public HTML shell,
 * the matching canonical, or the server bundles Vercel and Render start.
 */
import { readFile, access } from "fs/promises";
import path from "path";

const root = process.cwd();

const shells = [
  { file: "dist/public/index.html", canonical: "https://www.krydo.in/" },
  { file: "dist/public/about/index.html", canonical: "https://www.krydo.in/about" },
  { file: "dist/public/scf/index.html", canonical: "https://www.krydo.in/scf" },
  { file: "dist/public/download/index.html", canonical: "https://www.krydo.in/download" },
  { file: "dist/public/app/index.html", canonical: "https://www.krydo.in/download" },
  { file: "dist/public/verify/index.html", canonical: "https://www.krydo.in/verify" },
];

const requiredFiles = [
  "dist/index.cjs",
  "api/app.bundle.cjs",
  "dist/public/scf-evidence.json",
  "dist/public/robots.txt",
  "dist/public/sitemap.xml",
  "dist/public/.well-known/security.txt",
];

let failed = false;

for (const shell of shells) {
  const full = path.join(root, shell.file);
  try {
    const html = await readFile(full, "utf8");
    const needle = `rel="canonical" href="${shell.canonical}"`;
    if (!html.includes(needle)) {
      console.error(`missing canonical ${shell.canonical} in ${shell.file}`);
      failed = true;
    } else {
      console.log(`ok ${shell.file}`);
    }
  } catch {
    console.error(`missing ${shell.file}`);
    failed = true;
  }
}

for (const file of requiredFiles) {
  try {
    await access(path.join(root, file));
    console.log(`ok ${file}`);
  } catch {
    console.error(`missing ${file}`);
    failed = true;
  }
}

if (failed) process.exit(1);
console.log("production artifacts look complete");
