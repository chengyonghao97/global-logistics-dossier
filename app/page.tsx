import { CompanyDirectory } from "./components/CompanyDirectory";
import { companyCatalog } from "../data/company-catalog";

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="物流档案首页"><span className="brand-mark">LD</span><span><strong>LOGISTICS DOSSIER</strong><small>VERIFIED COMPANY RESEARCH</small></span></a>
        <nav aria-label="主导航"><a href="#archive">公司档案</a><a href="#comparison">横向结论</a><a href="#method">研究方法</a></nav>
        <span className="release-status"><i /> 持续更新</span>
      </header>

      <section className="hero" id="top">
        <div className="hero-kicker">GLOBAL LOGISTICS COMPANY ARCHIVE · 2025</div>
        <h1>全球物流公司<br />研究档案</h1>
        <div className="hero-bottom">
          <p>不是公司百科，也不是指标排行榜。这里从控制权、网络模式和单位经济出发，解释一家物流公司<strong>如何运转、靠什么赚钱、哪些判断仍需验证</strong>。</p>
          <div className="hero-stats" aria-label="当前档案状态"><span><b>{String(companyCatalog.length).padStart(2, "0")}</b> 家公司</span><span><b>03</b> 种网络模式</span><span><b>中 / EN</b> 双语架构</span></div>
        </div>
      </section>

      <section className="archive archive-directory" id="archive" aria-labelledby="archive-title">
        <div className="section-heading">
          <div><span className="eyebrow">ARCHIVE / 01</span><h2 id="archive-title">公司档案目录</h2></div>
          <p>目录会随公司数量增长；按地区、网络模式或名称快速定位。中文版为完整研究，英文版先提供核心摘要。</p>
        </div>
        <CompanyDirectory />
      </section>

      <section className="comparison" id="comparison" aria-labelledby="comparison-title">
        <div className="comparison-intro"><span className="eyebrow light">COMPARISON / 02</span><h2 id="comparison-title">先判断能不能比，<br />再讨论谁更好。</h2></div>
        <div className="comparison-answer"><p>三家公司不存在一个有意义的“总排名”。组织和会计边界不同，公司利润率、资本开支与 ROIC 只呈现各自边界内的经济结果。</p><div className="comparison-grid"><div><span>上市公司利润率</span><strong>中通最高</strong><small>不能代表伙伴端回报</small></div><div><span>端到端直营披露</span><strong>顺丰</strong><small>不作控制强弱排名</small></div><div><span>业务组合覆盖</span><strong>DHL 最广</strong><small>单年对冲不外推周期</small></div></div></div>
      </section>

      <section className="method" id="method" aria-labelledby="method-title">
        <div className="section-heading"><div><span className="eyebrow">METHOD / 03</span><h2 id="method-title">每个判断，都能回到证据。</h2></div><p>网站是阅读层，已复核台账仍是唯一事实源。</p></div>
        <ol className="method-steps"><li><b>01</b><span>原始来源</span><p>法定披露、监管资料与保存快照</p></li><li><b>02</b><span>事实与计算</span><p>年份、口径、公式和定位逐项登记</p></li><li><b>03</b><span>独立复核</span><p>编制与签署角色分离，拒绝静默改数</p></li><li><b>04</b><span>发布闭包</span><p>只发布递归依赖全部通过的结论</p></li></ol>
      </section>

      <footer className="site-footer"><div><span className="brand-mark inverse">LD</span><p>物流档案 / LOGISTICS DOSSIER</p></div><p>身份履历更新至 2026.08.21<br />经营研究 · 独立复核通过</p></footer>
    </main>
  );
}
