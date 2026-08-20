import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`https://logistics-dossier.example${path}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the verified logistics archive homepage", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>全球物流公司档案索引｜Logistics Dossier<\/title>/);
  assert.match(html, /全球物流公司/);
  assert.match(html, /顺丰控股/);
  assert.match(html, /中通快递/);
  assert.match(html, /DHL Group/);
  assert.equal((html.match(/打开出生与履历档案/g) ?? []).length >= 3, true);
  assert.match(html, /成立／源流/);
  assert.match(html, /创始人/);
  assert.match(html, /上市地点与代码/);
  assert.match(html, /href="\/companies\/sf-holding"/);
  assert.match(html, /每个判断，都能回到证据/);
  assert.match(html, /https?:\/\/[^"<]+\/og\.png/);
  assert.doesNotMatch(html, /codex-preview|SkeletonPreview|Your site is taking shape/);
});

for (const [slug, name, marker] of [
  ["sf-holding", "顺丰控股", "票均收入"],
  ["zto-express", "中通快递", "合作伙伴网络"],
  ["dhl-group", "DHL Group", "分部净对冲"],
]) {
  test(`renders readable company profile: ${slug}`, async () => {
    const response = await render(`/companies/${slug}`);
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.match(html, new RegExp(name));
    assert.match(html, /出生证明/);
    assert.match(html, /谁拥有，谁控制/);
    assert.match(html, /不是年表，是转折点/);
    assert.match(html, /谁在做关键决策/);
    assert.match(html, /业务组合/);
    assert.match(html, /看趋势，不只看一年/);
    assert.match(html, /核心商业问题/);
    assert.match(html, new RegExp(marker));
    assert.match(html, /返回公司索引/);
    assert.doesNotMatch(html, /property="og:image"|name="twitter:image"/);
  });
}

test("removes disposable starter assets and metadata", async () => {
  const [page, layout, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.doesNotMatch(page, /SkeletonPreview|codex-preview/);
  assert.doesNotMatch(layout, /Starter Project|codex-preview/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  await assert.rejects(access(new URL("../app/_sites-preview/SkeletonPreview.tsx", import.meta.url)));
  await access(new URL("../public/og.png", import.meta.url));
  await access(new URL(".openai/hosting.json", root));
});
