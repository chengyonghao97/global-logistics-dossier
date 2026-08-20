const companies = [
  {
    id: "sf-holding", index: "01", code: "LOG-CN-EXP-001", name: "顺丰控股", englishName: "SF Holding",
    market: "中国 · 综合物流", model: "端到端直营", accent: "sf",
    thesis: "综合物流的业务边界已经形成，但利润核心仍由国内速运及大件网络驱动。",
    question: "高质量放量能否抵消票均收入下降与重网络成本？",
    metrics: [["2025 收入", "3,082.3 亿元"], ["ROIC 代理值", "9.64%"], ["管理／自有全货机", "111／90 架"]],
    watch: "票均收入、人工成本率、国际业务利润、网络利用率", evidence: "4 份正式报告 · 308 条发布依赖",
  },
  {
    id: "zto-express", index: "02", code: "LOG-CN-EXP-002", name: "中通快递", englishName: "ZTO Express",
    market: "中国 · 电商快递", model: "合作伙伴网络", accent: "zto",
    thesis: "公司层面的规模、核心网络降本与现金创造成立，但不能外推合作伙伴端完整回报。",
    question: "规模和成本优势能否继续转化为利润与现金？",
    metrics: [["2025 包裹量", "385.17 亿件"], ["全国份额代理", "19.36%"], ["自由现金流代理", "58.68 亿元"]],
    watch: "相对行业增速、企业客户毛利、单票其他成本、伙伴健康", evidence: "1 份正式报告 · 163 条发布依赖",
  },
  {
    id: "dhl-group", index: "03", code: "LOG-DE-GLB-001", name: "DHL Group", englishName: "DHL Group",
    market: "德国 · 全球综合物流", model: "五个经营分部", accent: "dhl",
    thesis: "五分部组合在 2025 年出现单年对冲，Express 仍是利润中枢与风险集中点。",
    question: "全球网络能否在贸易流变化下持续创造超额回报？",
    metrics: [["2025 收入", "828.55 亿欧元"], ["公司 ROIC", "13.9%"], ["分部净对冲", "84 百万欧元"]],
    watch: "Express 货量、货代周期、净债务、贸易与碳成本", evidence: "1 份正式报告 · 100 条发布依赖",
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="物流档案首页">
          <span className="brand-mark">LD</span>
          <span><strong>LOGISTICS DOSSIER</strong><small>VERIFIED COMPANY RESEARCH</small></span>
        </a>
        <nav aria-label="主导航"><a href="#archive">公司档案</a><a href="#comparison">横向结论</a><a href="#method">研究方法</a></nav>
        <span className="release-status"><i /> v0.1 已核验</span>
      </header>

      <section className="hero" id="top">
        <div className="hero-kicker">GLOBAL LOGISTICS COMPANY ARCHIVE · 2025</div>
        <h1>全球物流公司<br />档案索引</h1>
        <div className="hero-bottom">
          <p>从商业模式、网络组织、资本回报到风险承载，建立一套<strong>可读、可比、可回查</strong>的物流公司研究档案。</p>
          <div className="hero-stats" aria-label="当前档案状态">
            <span><b>03</b>家公司</span><span><b>04</b>发布模块</span><span><b>100%</b>独立复核</span>
          </div>
        </div>
      </section>

      <section className="archive" id="archive" aria-labelledby="archive-title">
        <div className="section-heading">
          <div><span className="eyebrow">ARCHIVE / 01</span><h2 id="archive-title">选择一家公司</h2></div>
          <p>三种网络组织，三套不同的收入、成本与资本边界。</p>
        </div>
        <div className="company-grid">
          {companies.map((company) => (
            <article className={`company-card ${company.accent}`} id={company.id} key={company.id}>
              <div className="card-topline"><span className="card-index">{company.index}</span><span className="card-code">{company.code}</span><span className="verified">已发布</span></div>
              <div className="card-identity">
                <div className="monogram" aria-hidden="true">{company.accent === "sf" ? "SF" : company.accent === "zto" ? "Z" : "DHL"}</div>
                <div><p>{company.market}</p><h3>{company.name}</h3><span>{company.englishName}</span></div>
              </div>
              <div className="model-label">网络模式 / {company.model}</div>
              <p className="thesis">{company.thesis}</p>
              <dl className="metrics">
                {company.metrics.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
              </dl>
              <details>
                <summary>打开档案要点 <span aria-hidden="true">↗</span></summary>
                <div className="detail-body">
                  <div><span>核心问题</span><p>{company.question}</p></div>
                  <div><span>持续跟踪</span><p>{company.watch}</p></div>
                </div>
              </details>
              <a className="read-button" href={`/companies/${company.id}`}>
                阅读完整档案 <span aria-hidden="true">→</span>
              </a>
              <footer><span className="pulse" />{company.evidence}</footer>
            </article>
          ))}
        </div>
      </section>

      <section className="comparison" id="comparison" aria-labelledby="comparison-title">
        <div className="comparison-intro"><span className="eyebrow light">COMPARISON / 02</span><h2 id="comparison-title">先判断能不能比，<br />再讨论谁更好。</h2></div>
        <div className="comparison-answer">
          <p>三家公司不存在一个有意义的“总排名”。组织和会计边界不同，公司利润率、资本开支与 ROIC 只呈现各自边界内的经济结果。</p>
          <div className="comparison-grid">
            <div><span>上市公司利润率</span><strong>中通最高</strong><small>不能代表伙伴端回报</small></div>
            <div><span>端到端直营披露</span><strong>顺丰</strong><small>不作控制强弱排名</small></div>
            <div><span>业务组合覆盖</span><strong>DHL 最广</strong><small>单年对冲不外推周期</small></div>
          </div>
        </div>
      </section>

      <section className="method" id="method" aria-labelledby="method-title">
        <div className="section-heading"><div><span className="eyebrow">METHOD / 03</span><h2 id="method-title">每个判断，都能回到证据。</h2></div><p>网站是阅读层，已复核台账仍是唯一事实源。</p></div>
        <ol className="method-steps">
          <li><b>01</b><span>原始来源</span><p>法定披露、监管资料与保存快照</p></li>
          <li><b>02</b><span>事实与计算</span><p>年份、口径、公式和定位逐项登记</p></li>
          <li><b>03</b><span>独立复核</span><p>编制与签署角色分离，拒绝静默改数</p></li>
          <li><b>04</b><span>发布闭包</span><p>只发布递归依赖全部通过的结论</p></li>
        </ol>
      </section>

      <footer className="site-footer">
        <div><span className="brand-mark inverse">LD</span><p>物流档案 / LOGISTICS DOSSIER</p></div>
        <p>研究截止日 2026.08.20<br />首批样板 · 独立复核通过</p>
      </footer>
    </main>
  );
}
