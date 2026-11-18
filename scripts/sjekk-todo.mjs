// Stopper produksjonsbygget så lenge det står igjen FYLL INN- eller BEKREFT-felt.
// Briefen sier at siden ikke skal publiseres før alle er fylt inn.
// For å bygge et utkast lokalt: npm run build:utkast
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const hits = [];
function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(ts|tsx)$/.test(name)) {
      readFileSync(p, "utf8")
        .split("\n")
        .forEach((line, i) => {
          if (/todo\(\s*$|todo\(\s*"(FYLL INN|BEKREFT)"/.test(line)) hits.push(`${p}:${i + 1}`);
        });
    }
  }
}
walk("src");
if (hits.length) {
  console.error(`\nStopper: ${hits.length} FYLL INN/BEKREFT-felt gjenstår før siden kan publiseres:\n`);
  hits.forEach((h) => console.error("  " + h));
  console.error("\nFor et lokalt utkast: npm run build:utkast\n");
  process.exit(1);
}
console.log("Ingen FYLL INN/BEKREFT igjen.");
