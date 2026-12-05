import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
import assert from "node:assert/strict";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const ler = (arquivo) => readFileSync(join(raiz, arquivo), "utf8");
const paginas = ["index.html", "404.html"];

/** Caminhos locais usados em href, src e srcset (ignora links externos, âncoras, mailto e data:). */
function referenciasLocais(html) {
  const refs = new Set();
  for (const [, valor] of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) refs.add(valor);
  for (const [, lista] of html.matchAll(/\bsrcset="([^"]+)"/g)) {
    for (const item of lista.split(",")) refs.add(item.trim().split(/\s+/)[0]);
  }
  return [...refs]
    .filter((r) => !/^(https?:|mailto:|tel:|data:|#|\/\/)/.test(r))
    .map((r) => r.split("#")[0].split("?")[0])
    .filter(Boolean);
}

for (const pagina of paginas) {
  test(`${pagina}: todo arquivo local referenciado existe`, () => {
    for (const ref of referenciasLocais(ler(pagina))) {
      const caminho = ref.startsWith("/") ? ref.slice(1) : ref;
      assert.ok(existsSync(join(raiz, caminho)), `${pagina} referencia "${ref}", que não existe`);
    }
  });

  test(`${pagina}: tem lang, título e viewport`, () => {
    const html = ler(pagina);
    assert.match(html, /<html[^>]*\blang="pt-BR"/);
    assert.match(html, /<title>[^<]{3,}<\/title>/);
    assert.match(html, /<meta[^>]*name="viewport"/);
  });

  test(`${pagina}: toda imagem tem atributo alt`, () => {
    const imagens = ler(pagina).match(/<img\b[^>]*>/g) ?? [];
    for (const img of imagens) assert.match(img, /\balt="/, `imagem sem alt: ${img.slice(0, 80)}`);
  });
}

test("index.html tem descrição, canonical e prévia para redes sociais", () => {
  const html = ler("index.html");
  assert.match(html, /<meta[^>]*name="description"[^>]*content="[^"]{20,}"/);
  assert.match(html, /<link[^>]*rel="canonical"/);
  assert.match(html, /<meta[^>]*property="og:image"/);
});

test("robots.txt e sitemap.xml existem e se apontam", () => {
  assert.match(ler("robots.txt"), /Sitemap:\s*https:\/\//);
  const sitemap = ler("sitemap.xml");
  assert.match(sitemap, /<urlset/);
  assert.match(sitemap, /<loc>https:\/\/[^<]+<\/loc>/);
});
