// Locks onboarding PDFs for this public repo.
// DOCS_KEY=<docs_key from onboarding.access> node scripts/encrypt-docs.mjs <folder with pdfs>
import { createCipheriv, randomBytes } from "node:crypto";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const key = Buffer.from(process.env.DOCS_KEY ?? "", "hex");
if (key.length !== 32) throw new Error("Set DOCS_KEY to the 64 character key");
const from = process.argv[2];
for (const f of readdirSync(from).filter((f) => f.endsWith(".pdf"))) {
  const iv = randomBytes(12), c = createCipheriv("aes-256-gcm", key, iv);
  const body = Buffer.concat([c.update(readFileSync(path.join(from, f))), c.final()]);
  writeFileSync(path.join("data/onboarding-docs", f.replace(/pdf$/, "bin")), Buffer.concat([iv, c.getAuthTag(), body]));
  console.log("locked", f);
}
