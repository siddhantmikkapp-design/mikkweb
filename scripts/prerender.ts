/**
 * Post-build prerender script.
 * Run after `vite build` via: tsx scripts/prerender.ts
 *
 * Steps:
 *  1. Build an SSR bundle (entry-server.tsx → dist-ssr/)
 *  2. Read the CSS asset filename from the Vite manifest
 *  3. Import the SSR bundle, call render(url) for each route
 *  4. Inject rendered HTML + baked head tags into a full HTML document
 *  5. Write dist/index.html, dist/about/index.html, dist/contact/index.html
 */

import { build } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import fs from "fs";
import { pathToFileURL } from "url";

// ─── Constants ────────────────────────────────────────────────────────────────

const ROOT = path.resolve(process.cwd());
const DIST = path.join(ROOT, "dist");
const DIST_SSR = path.join(ROOT, "dist-ssr");
const MANIFEST_PATH = path.join(DIST, ".vite", "manifest.json");

const OG_IMAGE =
  "https://res.cloudinary.com/injhax8m/image/upload/f_auto,q_auto/v1783331560/mikk_og_1200x630_mqavph.png";
const FAVICON =
  "https://res.cloudinary.com/injhax8m/image/upload/v1783326243/mikk_favicon_32_nzb14j.png";

const ROUTES = [
  { url: "/",                 outDir: DIST,                                  outFile: path.join(DIST, "index.html") },
  { url: "/about",            outDir: path.join(DIST, "about"),            outFile: path.join(DIST, "about", "index.html") },
  { url: "/contact",          outDir: path.join(DIST, "contact"),          outFile: path.join(DIST, "contact", "index.html") },
  { url: "/delete-account",   outDir: path.join(DIST, "delete-account"),   outFile: path.join(DIST, "delete-account", "index.html") },
  { url: "/privacy-policy",   outDir: path.join(DIST, "privacy-policy"),   outFile: path.join(DIST, "privacy-policy", "index.html") },
  { url: "/terms-of-service", outDir: path.join(DIST, "terms-of-service"), outFile: path.join(DIST, "terms-of-service", "index.html") },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

interface ManifestEntry { file: string; css?: string[]; }

function readManifest(): Record<string, ManifestEntry> {
  if (!fs.existsSync(MANIFEST_PATH)) {
    throw new Error("Vite manifest not found. Run `vite build` first.");
  }
  return JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf-8"));
}

function getCssFile(): string {
  const manifest = readManifest();
  // Entry key in Vite manifest is the HTML entry file (index.html)
  const entry = manifest["index.html"] ?? manifest["src/main.tsx"];
  if (entry?.css?.length) return entry.css[0]; // e.g. "assets/index-abc123.css"
  // Fallback: find any .css entry
  for (const e of Object.values(manifest)) {
    if (e.css?.length) return e.css[0];
  }
  throw new Error("Could not locate compiled CSS in Vite manifest.");
}

function getJsFile(): string {
  const manifest = readManifest();
  const entry = manifest["index.html"] ?? manifest["src/main.tsx"];
  return entry?.file ?? ""; // e.g. "assets/index-Ck7hVTCf.js"
}

function buildHtml(appHtml: string, helmet: any, cssFile: string): string {
  const title       = helmet?.title?.toString()       ?? "<title>Mikk — Two Avatars, One Real Conversation</title>";
  const metaTags    = helmet?.meta?.toString()        ?? "";
  const linkTags    = helmet?.link?.toString()        ?? "";
  const scriptTags  = helmet?.script?.toString()      ?? "";

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="google-site-verification" content="7mqV0LzYb0Eq9dusA0bF2TMQ0MHMBsacXCRvxg4Uhwo" />

    ${title}
    ${metaTags}
    ${linkTags}

    <!-- Favicon -->
    <link rel="icon" type="image/png" href="${FAVICON}" />

    <!-- Compiled Tailwind CSS -->
    <link rel="stylesheet" href="/${cssFile}" />

    <!-- Performance: Cloudinary CDN hints -->
    <link rel="preconnect" href="https://res.cloudinary.com" crossorigin="anonymous" />
    <link rel="dns-prefetch" href="https://res.cloudinary.com" />

    <!-- Organization JSON-LD -->
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "Mikk",
      "url": "https://mikk.live",
      "logo": "${FAVICON}",
      "contactPoint": { "@type": "ContactPoint", "email": "admin@mikk.live" },
      "sameAs": [
        "https://www.linkedin.com/company/mikk-inter",
        "https://instagram.com/mikk.inter"
      ]
    }
    </script>

    ${scriptTags}
  </head>
  <body>
    <div id="root">${appHtml}</div>
    <script type="module" src="/${getJsFile()}"></script>
  </body>
</html>`;
}

// ─── Main ──────────────────────────────────────────────────────────────────────

async function prerender() {
  // 1. Build the SSR bundle
  console.log("[prerender] Building SSR bundle...");
  await build({
    configFile: false,
    root: ROOT,
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: { "@": ROOT },
    },
    build: {
      ssr: "src/entry-server.tsx",
      outDir: "dist-ssr",
      rollupOptions: {
        output: { format: "esm" },
      },
      emptyOutDir: true,
    },
    ssr: {
      noExternal: ["react-helmet-async"],
    },
  });
  console.log("[prerender] SSR bundle built.");

  // 2. Get the compiled CSS filename from the manifest
  const cssFile = getCssFile();
  console.log(`[prerender] CSS file: ${cssFile}`);

  // 3. Import the SSR bundle and render each route
  const ssrEntryPath = path.join(DIST_SSR, "entry-server.js");
  const { render } = (await import(pathToFileURL(ssrEntryPath).href)) as {
    render: (url: string) => { html: string; helmet: any };
  };

  for (const route of ROUTES) {
    console.log(`[prerender] Rendering ${route.url}...`);
    const { html: appHtml, helmet } = render(route.url);
    const fullHtml = buildHtml(appHtml, helmet, cssFile);

    fs.mkdirSync(route.outDir, { recursive: true });
    fs.writeFileSync(route.outFile, fullHtml, "utf-8");
    console.log(`[prerender] Written: ${route.outFile.replace(ROOT, "")}`);
  }

  // 4. Cleanup SSR build artefacts
  fs.rmSync(DIST_SSR, { recursive: true, force: true });
  console.log("[prerender] Done. SSR temp directory cleaned up.");
}

prerender().catch((err) => {
  console.error("[prerender] Error:", err);
  process.exit(1);
});
