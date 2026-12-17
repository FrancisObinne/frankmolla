import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { createServer } from "vite";

const root = process.cwd();
const dist = path.join(root, "dist");
const routes = [
  { route: "/", file: "index.html", title: "Rafikiz Mentorship | Home" },
  { route: "/about", file: "about/index.html", title: "Rafikiz Mentorship | About Rafiki" },
  { route: "/programmes", file: "programmes/index.html", title: "Rafikiz Mentorship | Programmes" },
  { route: "/signup", file: "signup/index.html", title: "Rafikiz Mentorship | Apply" },
  { route: "/contact", file: "contact/index.html", title: "Rafikiz Mentorship | Contact Rafiki" },
];
const description = 'Honest, experience-led mentorship from Frank "Rafiki" Molla, founder of Executive Connect. One-on-one, small groups of up to 12, and talks for teams. Apply today.';

const setMetaContent = (html, name, content, property = false) => {
  const attribute = property ? "property" : "name";
  const tagPattern = new RegExp(`<meta(?=[^>]*${attribute}="${name}")[^>]*>`);
  const escapedContent = content
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
  return html.replace(tagPattern, (tag) =>
    tag.replace(/content="[^"]*"/, `content="${escapedContent}"`),
  );
};

const server = await createServer({
  server: { middlewareMode: true },
  appType: "custom",
});

try {
  const { prerenderRoute } = await server.ssrLoadModule("/src/prerenderPages.tsx");
  const template = await readFile(path.join(dist, "index.html"), "utf8");
  const manifest = JSON.parse(
    await readFile(path.join(dist, ".vite", "manifest.json"), "utf8"),
  );
  const assetUrls = Object.entries(manifest)
    .filter(([key, asset]) => key.startsWith("src/assets/") || asset.src?.startsWith("src/assets/"))
    .filter(([, asset]) => asset.file)
    .map(([key, asset]) => ({
      source: (key.startsWith("src/assets/") ? key : asset.src).replace(/^\/+/, ""),
      built: `/${asset.file.replace(/^\/+/, "")}`,
    }));

  const rewriteAssetUrls = (html) => {
    for (const { source, built } of assetUrls) {
      const escapedSource = source.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const sourcePattern = new RegExp(
        `(?<![\\w/])/?${escapedSource}(?<suffix>[?#][^\\s\\\"']*)?`,
        "g",
      );
      html = html.replace(sourcePattern, (_match, ...args) => {
        const suffix = args.at(-1)?.suffix ?? "";
        return `${built}${suffix}`;
      });
    }
    return html;
  };

  for (const { route, file, title } of routes) {
    let html = template.replace(/<title>.*?<\/title>/s, `<title>${title}</title>`);
    html = setMetaContent(html, "description", description);
    html = setMetaContent(html, "og:title", title, true);
    html = setMetaContent(html, "og:description", description, true);
    html = html.replace('<div id="root"></div>', `<div id="root">${prerenderRoute(route)}</div>`);
    html = rewriteAssetUrls(html);

    const target = path.join(dist, file);
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, html, "utf8");
  }
} finally {
  await server.close();
}
