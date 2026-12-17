const fs = require("fs");
const path = require("path");

const sourceFiles = ["index.html", "style.css", "script.js"];
const outputDirectory = path.join(__dirname, "dist");

fs.rmSync(outputDirectory, { recursive: true, force: true });
fs.mkdirSync(outputDirectory, { recursive: true });

for (const file of sourceFiles) {
  fs.copyFileSync(path.join(__dirname, file), path.join(outputDirectory, file));
}

fs.cpSync(
  path.join(__dirname, "assets"),
  path.join(outputDirectory, "assets"),
  { recursive: true }
);
