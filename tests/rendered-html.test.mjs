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
  assert.match(html, /公司档案目录/);
  assert.match(html, /搜索档案/);
  assert.match(html, /网络模式/);
  assert.match(html, /href="\/companies\/sf-holding"/);
  assert.match(html, /href="\/en\/companies\/sf-holding"/);
  assert.equal((html.match(/完整档案/g) ?? []).length >= 3, true);
  assert.equal((html.match(/Research summary/g) ?? []).length >= 3, true);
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
    assert.match(html, /执行摘要与核心判断/);
    assert.match(html, /公司身份与发展轨迹/);
    assert.match(html, /业务版图与收入结构/);
    assert.match(html, /物流网络与核心资产/);
    assert.match(html, /运营能力与单位经济模型/);
    assert.match(html, /技术与供应链能力/);
    assert.match(html, /财务质量与资本配置/);
    assert.match(html, /竞争位置与核心壁垒/);
    assert.match(html, /组织、管理层与关键关系/);
    assert.match(html, /风险、争议与未来验证/);
    assert.match(html, /数据、来源与更新记录/);
    assert.match(html, new RegExp(marker));
    assert.match(html, /返回公司索引/);
    for (const moduleLabel of ["核心判断", "公司与控制", "业务与网络", "运营效率", "财务与资本", "竞争壁垒", "风险与未来"]) {
      assert.match(html, new RegExp(moduleLabel));
    }
    assert.doesNotMatch(html, /property="og:image"|name="twitter:image"/);
  });
}

for (const [slug, name, marker] of [
  ["sf-holding", "SF Holding", "Revenue per parcel"],
  ["zto-express", "ZTO Express", "partner network"],
  ["dhl-group", "DHL Group", "segment offset"],
]) {
  test(`renders a distinct English research summary: ${slug}`, async () => {
    const response = await render(`/en/companies/${slug}`);
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.match(html, new RegExp(name));
    assert.match(html, /ENGLISH RESEARCH SUMMARY/);
    assert.match(html, /Research view/);
    assert.match(html, /Strengths and risks/);
    assert.match(html, /What to watch/);
    assert.match(html, /Summary, not mechanical translation/);
    assert.match(html, new RegExp(marker, "i"));
    assert.match(html, new RegExp(`href="/companies/${slug}"`));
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
