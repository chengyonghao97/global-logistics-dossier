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
  assert.match(html, /京东物流/);
  assert.match(html, /GXO Logistics/);
  assert.match(html, /18<\/b> 家公司/);
  assert.match(html, /公司档案目录/);
  assert.match(html, /搜索档案/);
  assert.match(html, /网络模式/);
  assert.match(html, /href="\/companies\/sf-holding"/);
  assert.match(html, /href="\/en\/companies\/sf-holding"/);
  assert.equal((html.match(/完整档案/g) ?? []).length >= 3, true);
  assert.equal((html.match(/Research summary/g) ?? []).length >= 3, true);
  assert.match(html, /好读，也能回到原始资料/);
  assert.match(html, /18 张核心业务流程图/);
  assert.match(html, /https?:\/\/[^"<]+\/og\.png/);
  assert.doesNotMatch(html, /codex-preview|SkeletonPreview|Your site is taking shape/);
});

for (const [slug, name, marker] of [
  ["jd-logistics", "京东物流", "自动化仓"],
  ["cainiao", "菜鸟", "调整 EBITA"],
  ["jt-express", "极兔速递", "301.3 亿件"],
  ["yto-express", "圆通速递", "经营现金流"],
  ["full-truck-alliance", "满帮集团", "履约订单"],
  ["ane-logistics", "安能物流", "1,400 万吨"],
  ["ups", "UPS", "2,080 万件"],
  ["fedex", "FedEx", "One FedEx"],
  ["maersk", "Maersk", "Gemini"],
  ["kuehne-nagel", "Kuehne\\+Nagel", "转换率"],
  ["dsv", "DSV", "Schenker"],
  ["gxo-logistics", "GXO Logistics", "合同物流"],
  ["dp-world", "DP World", "9,340 万 TEU"],
  ["ch-robinson", "C.H. Robinson", "45 万家"],
  ["lineage", "Lineage", "经济利用率"],
]) {
  test(`renders public-source research profile: ${slug}`, async () => {
    const response = await render(`/companies/${slug}`);
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.match(html, new RegExp(name));
    assert.match(html, /中文完整档案/);
    assert.match(html, /公司速览与理解要点/);
    assert.match(html, /公司身份与发展轨迹/);
    assert.match(html, /业务版图与收入结构/);
    assert.match(html, /运营表现与效率来源/);
    assert.match(html, /技术与供应链能力/);
    assert.match(html, /财务概览与重要资本动作/);
    assert.match(html, /行业位置与差异化能力/);
    assert.match(html, /风险与后续观察/);
    assert.match(html, /CORE BUSINESS FLOW/);
    assert.match(html, /读图重点/);
    assert.match(html, /KEY EVENTS \/ COMPANY EVOLUTION/);
    assert.match(html, /关键事件与公司演变/);
    assert.doesNotMatch(html, /为什么重要/);
    assert.equal((html.match(/class="company-event-copy"/g) ?? []).length >= 6, true);
    assert.match(html, /先用白话读懂这家公司/);
    assert.match(html, /一票货物怎样走完整条链路/);
    assert.match(html, /客户买到什么，公司怎样收费/);
    assert.match(html, /网络数字，以及这些数字不能说明什么/);
    assert.match(html, /这些数字为什么会变化/);
    assert.match(html, /读懂这家公司需要知道的词/);
    assert.match(html, /数据附录与证据边界/);
    assert.match(html, new RegExp(marker));
    assert.match(html, /原始来源入口/);
    assert.match(html, /完整公司档案/);
  });

  test(`renders English public-source summary: ${slug}`, async () => {
    const response = await render(`/en/companies/${slug}`);
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.match(html, /ENGLISH RESEARCH SUMMARY/);
    assert.match(html, /Strengths and risks/);
    assert.match(html, /Public-source research edition/);
    assert.match(html, new RegExp(`href="/companies/${slug}"`));
  });
}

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
    assert.match(html, /公司速览与理解要点/);
    assert.match(html, /公司身份与发展轨迹/);
    assert.match(html, /业务版图与收入结构/);
    assert.match(html, /物流网络与核心资产/);
    assert.match(html, /运营表现与效率来源/);
    assert.match(html, /技术与供应链能力/);
    assert.match(html, /财务概览与重要资本动作/);
    assert.match(html, /行业位置与差异化能力/);
    assert.match(html, /组织、管理层与关键关系/);
    assert.match(html, /风险与后续观察/);
    assert.match(html, /CORE BUSINESS FLOW/);
    assert.match(html, /读图重点/);
    assert.match(html, /KEY EVENTS \/ COMPANY EVOLUTION/);
    assert.match(html, /关键事件与公司演变/);
    assert.doesNotMatch(html, /为什么重要/);
    assert.equal((html.match(/class="company-event-copy"/g) ?? []).length >= 6, true);
    assert.match(html, /数据、来源与更新记录/);
    assert.match(html, new RegExp(marker));
    assert.match(html, /返回公司索引/);
    for (const moduleLabel of ["公司速览", "公司与控制", "业务与网络", "运营表现", "财务概览", "行业位置", "后续观察"]) {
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
