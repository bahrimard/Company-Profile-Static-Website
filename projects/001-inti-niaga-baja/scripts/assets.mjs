// Pipeline aset ber-fingerprint: Tailwind -> CSS ber-hash, esbuild -> JS ber-hash (code splitting), hash ikon.
// Nama file ber-hash dapat di-cache setahun (immutable); perubahan isi otomatis menghasilkan URL baru.
import { build } from "esbuild";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, renameSync, rmSync } from "node:fs";
import { join, relative } from "node:path";

export const sha = (buf) => createHash("sha256").update(buf).digest("hex").slice(0, 10);
const toUrl = (p) => "/" + p.split("\\").join("/");

/**
 * @param {string} outDir folder output Eleventy (mis. "dist/")
 * @returns {Promise<{css:string, js:string, icons:string}>} URL aset untuk dipakai template
 */
export async function buildAssets(outDir) {
  const cssDir = join(outDir, "assets/css");
  const jsDir = join(outDir, "assets/js");
  // Bersihkan hasil lama agar file ber-hash lama tidak menumpuk
  rmSync(cssDir, { recursive: true, force: true });
  rmSync(jsDir, { recursive: true, force: true });
  rmSync(join(outDir, "lib"), { recursive: true, force: true });
  mkdirSync(cssDir, { recursive: true });

  // CSS
  execFileSync("node_modules/.bin/tailwindcss", ["-i", "src/assets/css/main.css", "-o", join(cssDir, "main.css"), "--minify"], { stdio: "inherit" });
  const cssName = `main.${sha(readFileSync(join(cssDir, "main.css")))}.css`;
  renameSync(join(cssDir, "main.css"), join(cssDir, cssName));

  // JS: satu entry + chunk dinamis per fitur; semua import (termasuk src/lib) dibundel dan di-minify
  const result = await build({
    entryPoints: ["src/assets/js/site.js"],
    outdir: jsDir,
    bundle: true,
    splitting: true,
    format: "esm",
    target: ["es2020"],
    minify: true,
    legalComments: "none",
    entryNames: "[name].[hash]",
    chunkNames: "[name]-[hash]",
    metafile: true,
    logLevel: "silent",
  });
  const entry = Object.entries(result.metafile.outputs).find(([, o]) => o.entryPoint?.endsWith("site.js"));
  if (!entry) throw new Error("Entry JS tidak ditemukan pada hasil esbuild");

  return {
    css: toUrl(relative(outDir, join(cssDir, cssName))),
    js: toUrl(relative(outDir, entry[0])),
    icons: `/assets/icons.svg?v=${sha(readFileSync("src/assets/icons.svg"))}`,
  };
}
