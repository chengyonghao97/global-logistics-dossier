import Link from "next/link";
import type { QuickProfile } from "../../data/quick-profiles";
import { profileExpansions } from "../../data/profile-expansions";
import { deepProfiles } from "../../data/deep-profiles";
import { CoreBusinessFlow } from "./CoreBusinessFlow";
import { CompanyEventTimeline } from "./CompanyEventTimeline";

export function QuickCompanyProfile({ profile, slug }: { profile: QuickProfile; slug: string }) {
  const detail = profileExpansions[slug];
  const deep = deepProfiles[slug];
  if (!detail) throw new Error(`Missing full profile expansion: ${slug}`);

  return (
    <main className={`profile-page ${profile.accent}`}>
      <header className="profile-nav">
        <Link className="brand" href="/" aria-label="返回全球物流公司档案索引"><span className="brand-mark">LD</span><span><strong>LOGISTICS DOSSIER</strong><small>COMPANY PROFILE ARCHIVE</small></span></Link>
        <div className="profile-nav-actions"><Link href={`/en/companies/${slug}`}>EN · Summary</Link><Link className="back-link" href="/">← 返回公司索引</Link></div>
      </header>

      <section className="profile-hero">
        <div className="profile-breadcrumb">档案索引 / {profile.code} / 中文完整档案</div>
        <div className="profile-title-row"><div><p>{profile.market}</p><h1>{profile.name}</h1><span>{profile.englishName} · {profile.model}</span></div><div className="profile-seal">公司档案<br /><b>来源可查</b></div></div>
        <p className="profile-thesis">{profile.thesis}</p>
        <nav className="profile-jumps" aria-label="档案章节导航"><a href="#brief">公司速览</a><a href="#identity">公司与控制</a><a href="#business">业务与网络</a><a href="#operations">运营表现</a><a href="#finance">财务概览</a><a href="#competition">行业位置</a><a href="#risks">后续观察</a></nav>
      </section>

      <section className="profile-section reading-section profile-brief" id="brief" aria-labelledby="brief-title">
        <div className="profile-section-title"><span>01 / COMPANY AT A GLANCE</span><h2 id="brief-title">公司速览与理解要点</h2></div>
        <div className="reading-lede"><p><b>当前阶段</b>{profile.stage}。</p><p><b>理解这家公司的关键</b>{profile.thesis}</p></div>
        <div className="key-figure-strip">{profile.metrics.map(([label, value, note]) => <div key={label}><span>{label}</span><strong>{value}</strong><small>{note}</small></div>)}</div>
        <div className="verdict-grid"><div><h3>三项核心优势</h3>{profile.strengths.map(([title, body]) => <article key={title}><strong>{title}</strong><p>{body}</p><small>依据公开披露归纳</small></article>)}</div><div><h3>三项主要风险</h3>{profile.risks.map(([title, body]) => <article key={title}><strong>{title}</strong><p>{body}</p><small>需要持续观察</small></article>)}</div></div>
        <div className="research-questions"><h3>四个问题，帮助读懂这家公司</h3>{detail.questions.map(([question, answer, evidence], index) => <article key={question}><span>Q{String(index + 1).padStart(2, "0")}</span><div><h4>{question}</h4><p>{answer}</p><small>依据：{evidence}</small></div></article>)}</div>
      </section>

      <section className="profile-section reading-section profile-identity" id="identity" aria-labelledby="identity-title">
        <div className="profile-section-title"><span>02 / ORIGIN & CONTROL</span><h2 id="identity-title">公司身份与发展轨迹</h2></div>
        <div className="chapter-intro"><strong>先回答它是谁，再回答它如何成为今天的公司。</strong><p>品牌、上市主体、实际控制和伙伴网络不一定处于同一边界。</p></div>
        <div className="identity-ledger">{profile.identity.map(([label, value]) => <article key={label}><span>{label}</span><strong>{value}</strong><p>以最新公司披露为准</p></article>)}</div>
        <div className="text-panels"><div><h3>股权结构与实际控制</h3>{detail.ownership.map(([holder, stake, control]) => <article key={holder}><strong>{holder}</strong><b>{stake}</b><p>{control}</p></article>)}</div><div><h3>组织、管理层与关键关系</h3>{detail.leadership.map(([name, role, note]) => <article key={name}><strong>{name}</strong><b>{role}</b><p>{note}</p></article>)}</div></div>
        <CompanyEventTimeline slug={slug} companyName={profile.name} />
      </section>

      <section className="profile-section reading-section" id="business" aria-labelledby="business-title">
        <div className="profile-section-title"><span>03 / BUSINESS & NETWORK</span><h2 id="business-title">业务版图与收入结构</h2></div>
        <div className="chapter-intro"><strong>业务列表不是答案，网络如何承接产品和货量才是。</strong><p>以下把收入角色、控制边界和关键网络节点分开。</p></div>
        <div className="business-table" role="table" aria-label={`${profile.name}业务组合`}><div className="business-head" role="row"><span>业务</span><span>组合角色</span><span>经济信号</span></div>{profile.businesses.map(([name, body], index) => <div className="business-row" role="row" key={name}><strong>{name}</strong><span>{index === 0 ? "核心业务" : "邻接业务"}</span><p>{body}</p></div>)}</div>
        <div className="editorial-subhead"><span>03.2 / NETWORK & ASSETS</span><h3>物流网络与核心资产</h3></div>
        <div className="research-note-list full-width-notes">{profile.network.map(([title, body]) => <article key={title}><h4>{title}</h4><p>{body}</p><small>网络覆盖不等同全部自有</small></article>)}</div>
        <CoreBusinessFlow slug={slug} companyName={profile.name} />
        {deep && <>
          <div className="editorial-subhead"><span>03.3 / HOW IT REALLY WORKS</span><h3>先用白话读懂这家公司</h3></div>
          <div className="deep-prose">{deep.plainLanguage.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
          <div className="editorial-subhead"><span>03.4 / OPERATING FLOW</span><h3>一票货物怎样走完整条链路</h3></div>
          <div className="flow-ledger">{deep.operatingFlow.map((item) => <article key={item.step}><span>{item.step}</span><div><h4>{item.title}</h4><p>{item.body}</p></div></article>)}</div>
          <div className="editorial-subhead"><span>03.5 / SERVICE MAP</span><h3>客户买到什么，公司怎样收费</h3></div>
          <div className="service-map">{deep.serviceMap.map((item) => <article key={item.name}><h4>{item.name}</h4><dl><div><dt>谁会购买</dt><dd>{item.customer}</dd></div><div><dt>如何交付</dt><dd>{item.delivery}</dd></div><div><dt>收入逻辑</dt><dd>{item.revenue}</dd></div></dl></article>)}</div>
          <div className="editorial-subhead"><span>03.6 / NETWORK IN NUMBERS</span><h3>网络数字，以及这些数字不能说明什么</h3></div>
          <div className="network-fact-ledger">{deep.networkFacts.map(([label, value, note]) => <article key={label}><span>{label}</span><strong>{value}</strong><p>{note}</p></article>)}</div>
        </>}
      </section>

      <section className="profile-section reading-section profile-operations" id="operations" aria-labelledby="operations-title">
        <div className="profile-section-title"><span>04 / OPERATING PERFORMANCE</span><h2 id="operations-title">运营表现与效率来源</h2></div>
        <div className="chapter-intro"><strong>规模必须落到单价、单位成本和网络利用率，才有经营意义。</strong><p>技术只有转化为效率、服务或现金，才构成壁垒。</p></div>
        <div className="research-columns operations-columns"><div><div className="editorial-subhead compact"><span>04.1 / UNIT ECONOMICS</span><h3>单位经济</h3></div><div className="research-note-list">{detail.unitEconomics.map(([title, body, evidence]) => <article key={title}><h4>{title}</h4><p>{body}</p><small>{evidence}</small></article>)}</div></div><div><div className="editorial-subhead compact"><span>04.2 / TECHNOLOGY</span><h3>技术与供应链能力</h3></div><div className="technology-list">{detail.technology.map(([title, body, stage]) => <article key={title}><span>{stage}</span><h4>{title}</h4><p>{body}</p></article>)}</div></div></div>
      </section>

      <section className="profile-section reading-section profile-finance" id="finance" aria-labelledby="finance-title">
        <div className="profile-section-title"><span>05 / FINANCIAL OVERVIEW</span><h2 id="finance-title">财务概览与重要资本动作</h2></div>
        <div className="chapter-intro"><strong>增长只有转化为现金和资本回报，才构成经营质量。</strong><p>五年表同时保留并表、分拆和统计口径断点，避免机械外推。</p></div>
        <div className="table-scroll"><table className="five-year-table"><thead><tr><th>指标</th>{detail.financialYears.map((year) => <th key={year}>{year}</th>)}</tr></thead><tbody>{detail.financials.map(([label, ...values]) => <tr key={label}><th>{label}</th>{values.map((value, index) => <td key={`${label}-${index}`}>{value}</td>)}</tr>)}</tbody></table></div>
        <p className="table-note">数字按公开披露单位整理；“约”、空缺与口径变化均原样保留，不以推算填补。</p>
        <div className="capital-history"><div><h3>关键融资、并购与分拆</h3>{detail.capitalMoves.map(([year, title, body]) => <article key={`${year}-${title}`}><time>{year}</time><div><strong>{title}</strong><p>{body}</p></div></article>)}</div><div><h3>资本配置要回答的问题</h3>{profile.metrics.map(([label, value, note]) => <article key={label}><time>{label}</time><div><strong>{value}</strong><p>{note}</p></div></article>)}</div></div>
        {deep && <><div className="editorial-subhead"><span>05.3 / HOW THE MONEY WORKS</span><h3>这些数字为什么会变化</h3></div><div className="deep-prose numbered-prose">{deep.moneyLogic.map((paragraph, index) => <article key={paragraph}><span>{String(index + 1).padStart(2, "0")}</span><p>{paragraph}</p></article>)}</div></>}
      </section>

      <section className="profile-section reading-section profile-competition" id="competition" aria-labelledby="competition-title">
        <div className="profile-section-title"><span>06 / INDUSTRY POSITION</span><h2 id="competition-title">行业位置与差异化能力</h2></div>
        <div className="chapter-intro"><strong>竞争分析不是列同行，而是寻找差异能够持续的原因。</strong><p>只在可比口径上讨论规模、服务、效率与资本差异。</p></div>
        <div className="comparison-notes">{detail.competition.map(([title, body, evidence]) => <article key={title}><h4>{title}</h4><p>{body}</p><small>{evidence}</small></article>)}</div>
        <div className="editorial-subhead"><span>06.2 / RELATIONSHIPS</span><h3>组织与关键关系</h3></div>
        <div className="inline-notes relationship-notes">{detail.relationships.map(([title, body, evidence]) => <article key={title}><strong>{title}</strong><p>{body}</p><small>{evidence}</small></article>)}</div>
      </section>

      <section className="profile-section reading-section profile-watch" id="risks" aria-labelledby="risks-title">
        <div className="profile-section-title"><span>07 / RISKS & WHAT TO WATCH</span><h2 id="risks-title">风险与后续观察</h2></div>
        <div className="scenario-grid">{detail.scenarios.map(([title, trigger, result]) => <article key={title}><span>{title}</span><p>{trigger}</p><strong>{result}</strong></article>)}</div>
        <div className="editorial-subhead"><span>未来 12—36 个月</span><h3>最值得跟踪的信号</h3></div>
        <ol className="watch-list">{profile.watchlist.map((item, index) => <li key={item}><b>{String(index + 1).padStart(2, "0")}</b>{item}</li>)}</ol>
        {deep && <>
          <div className="editorial-subhead"><span>07.3 / GLOSSARY</span><h3>读懂这家公司需要知道的词</h3></div>
          <div className="glossary-grid">{deep.glossary.map(([term, definition]) => <article key={term}><strong>{term}</strong><p>{definition}</p></article>)}</div>
        </>}
      </section>

      <section className="profile-boundary" id="appendix" aria-labelledby="appendix-title">
        <span>APPENDIX / 数据、来源与更新记录</span><h2 id="appendix-title">数据附录与证据边界</h2><p>{profile.boundary}</p>
        <div className="appendix-facts"><div><span>档案编号</span><strong>{profile.code}</strong></div><div><span>版本日期</span><strong>2026-08-24</strong></div><div><span>发布状态</span><strong>完整公司档案</strong></div><div><span>资料范围</span><strong>{detail.closure}</strong></div></div>
        <div className="source-links"><strong>原始来源入口</strong>{profile.sources.map((source) => <a href={source.href} target="_blank" rel="noreferrer" key={source.href}>{source.label} ↗</a>)}</div>
        <footer><i />官方披露优先；公司自述、可核实事实、口径变化与信息缺口分开标注</footer>
      </section>

      <footer className="profile-footer"><Link href="/">查看其他公司</Link><Link href={`/en/companies/${slug}`}>Read English summary →</Link></footer>
    </main>
  );
}
