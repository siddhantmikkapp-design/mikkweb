import type { Plugin } from 'vite';
import fs from 'fs';
import path from 'path';

interface RouteConfig {
  route: string;
  title: string;
  description: string;
  canonical: string;
  headlineText: string;      // visible body text for noscript (crawler proof)
  bodyText: string;
}

const OG_IMAGE =
  'https://res.cloudinary.com/injhax8m/image/upload/f_auto,q_auto/v1783331560/mikk_og_1200x630_mqavph.png';
const FAVICON =
  'https://res.cloudinary.com/injhax8m/image/upload/v1783326243/mikk_favicon_32_nzb14j.png';

const ROUTES: RouteConfig[] = [
  {
    route: '/',
    title: 'Mikk — Two Avatars, One Real Conversation',
    description:
      "Type your message, theirs types back — speak to each other through expressive 3D avatars, without ever turning on a camera. Join the waitlist.",
    canonical: 'https://mikk.live/',
    headlineText: 'You type. Mikk speaks.',
    bodyText:
      'Two avatars, one real conversation. You type your message, theirs types back, and you speak to each other through avatars, without ever turning on a camera.',
  },
  {
    route: '/about',
    title: 'About Mikk — A Different Register of Speech',
    description:
      "The story behind Mikk, why we built a conversation platform for people who'd rather express than expose themselves.",
    canonical: 'https://mikk.live/about',
    headlineText: 'A different register of speech.',
    bodyText:
      'Mikk is built precisely for the quiet gap between video calls and text messages — a space where you can express without being exposed.',
  },
  {
    route: '/contact',
    title: 'Contact Mikk — Say Something',
    description:
      'Reach out for press, partnership, or a quiet note on communication.',
    canonical: 'https://mikk.live/contact',
    headlineText: 'Say something.',
    bodyText:
      'Whether a philosophical inquiry, press collaboration, or just a quiet note on communication. We read slowly and reply deliberately.',
  },
];

function buildHead(cfg: RouteConfig): string {
  return `
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${cfg.title}</title>
    <meta name="description" content="${cfg.description}" />
    <link rel="canonical" href="${cfg.canonical}" />
    <link rel="icon" type="image/png" href="${FAVICON}" />

    <!-- Open Graph -->
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Mikk" />
    <meta property="og:title" content="${cfg.title}" />
    <meta property="og:description" content="${cfg.description}" />
    <meta property="og:url" content="${cfg.canonical}" />
    <meta property="og:image" content="${OG_IMAGE}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="Mikk — two expressive 3D avatars having a real conversation" />

    <!-- Twitter Card -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${cfg.title}" />
    <meta name="twitter:description" content="${cfg.description}" />
    <meta name="twitter:image" content="${OG_IMAGE}" />

    <!-- Performance -->
    <link rel="preconnect" href="https://res.cloudinary.com" crossorigin="anonymous" />
    <link rel="dns-prefetch" href="https://res.cloudinary.com" />

    <!-- JSON-LD Organization -->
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
    </script>`;
}

function buildNoscript(cfg: RouteConfig): string {
  return `<noscript>
  <h1>${cfg.headlineText}</h1>
  <p>${cfg.bodyText}</p>
</noscript>`;
}

export function staticPagesPlugin(): Plugin {
  return {
    name: 'vite-static-pages',
    apply: 'build',
    closeBundle() {
      const distDir = path.resolve(process.cwd(), 'dist');
      const templatePath = path.join(distDir, 'index.html');

      if (!fs.existsSync(templatePath)) {
        console.warn('[static-pages] dist/index.html not found — skipping.');
        return;
      }

      const template = fs.readFileSync(templatePath, 'utf-8');

      for (const cfg of ROUTES) {
        // Replace the entire <head> content with our baked-in meta tags
        let html = template.replace(
          /<head>[\s\S]*?<\/head>/,
          `<head>${buildHead(cfg)}\n  </head>`,
        );

        // Inject noscript block right after <div id="root">
        html = html.replace(
          '<div id="root"></div>',
          `<div id="root"></div>\n  ${buildNoscript(cfg)}`,
        );

        // Write to route-specific directory
        if (cfg.route === '/') {
          fs.writeFileSync(templatePath, html, 'utf-8');
          console.log(`[static-pages] Written: dist/index.html`);
        } else {
          const dirPath = path.join(distDir, cfg.route.slice(1)); // strip leading /
          fs.mkdirSync(dirPath, { recursive: true });
          fs.writeFileSync(path.join(dirPath, 'index.html'), html, 'utf-8');
          console.log(`[static-pages] Written: dist${cfg.route}/index.html`);
        }
      }
    },
  };
}
