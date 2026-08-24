import { CompanyDirectory } from "./components/CompanyDirectory";
import { companyCatalog } from "../data/company-catalog";

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="物流档案首页"><span className="brand-mark">LD</span><span><strong>LOGISTICS DOSSIER</strong><small>COMPANY PROFILE ARCHIVE</small></span></a>
        <nav aria-label="主导航"><a href="#archive">公司档案</a><a href="#comparison">阅读说明</a><a href="#method">资料标准</a></nav>
        <span className="release-status"><i /> 持续更新</span>
      </header>

      <section className="hero" id="top">
        <div className="hero-kicker">GLOBAL LOGISTICS COMPANY ARCHIVE · 2026 EDITION</div>
        <h1>全球物流公司<br />档案集</h1>
        <div className="hero-bottom">
          <p>用一份可以从头读完的公司档案，解释一家物流公司<strong>是谁、如何运转、服务谁，以及它在行业里的位置</strong>。</p>
          <div className="hero-stats" aria-label="当前档案状态"><span><b>{String(companyCatalog.length).padStart(2, "0")}</b> 家公司</span><span><b>03</b> 种网络模式</span><span><b>中 / EN</b> 双语架构</span></div>
        </div>
      </section>

      <section className="archive archive-directory" id="archive" aria-labelledby="archive-title">
        <div className="section-heading">
          <div><span className="eyebrow">ARCHIVE / 01</span><h2 id="archive-title">公司档案目录</h2></div>
          <p>18 家公司覆盖快递、货代、海运、港口、合同物流、冷链与数字货运；每份档案都包含公司沿革、业务网络、核心流程、经营表现和原始来源。</p>
        </div>
        <CompanyDirectory />
      </section>

      <section className="comparison" id="comparison" aria-labelledby="comparison-title">
        <div className="comparison-intro"><span className="eyebrow light">READING GUIDE / 02</span><h2 id="comparison-title">先看它怎样运转，<br />再理解规模与数字。</h2></div>
        <div className="comparison-answer"><p>承运人、货代、平台、港口与冷链仓储商做的是不同生意。每份档案先用核心业务流程图解释货物、信息和参与者如何连接，再展示与该模式真正相关的经营数字。</p><div className="comparison-grid"><div><span>组织方式</span><strong>直营 / 伙伴 / 平台</strong><small>决定谁控制服务</small></div><div><span>核心流程</span><strong>货物 / 信息 / 节点</strong><small>先看公司如何工作</small></div><div><span>经营数字</span><strong>只在同一边界理解</strong><small>避免把不同模式硬比</small></div></div></div>
      </section>

      <section className="method" id="method" aria-labelledby="method-title">
        <div className="section-heading"><div><span className="eyebrow">EDITORIAL STANDARD / 03</span><h2 id="method-title">好读，也能回到原始资料。</h2></div><p>先把公司讲清楚，再把事实来源和信息边界留给愿意深入的读者。</p></div>
        <ol className="method-steps"><li><b>01</b><span>公司身份</span><p>分清品牌、法律主体、控制权与上市地点</p></li><li><b>02</b><span>业务流程</span><p>用货物与信息流解释公司如何完成服务</p></li><li><b>03</b><span>经营表现</span><p>保留年份、单位和统计边界，不混用口径</p></li><li><b>04</b><span>原始来源</span><p>优先公司年报、监管文件与官方网站</p></li></ol>
      </section>

      <footer className="site-footer"><div><span className="brand-mark inverse">LD</span><p>物流档案 / LOGISTICS DOSSIER</p></div><p>档案目录更新至 2026.08.24<br />18 家完整档案 · 18 张核心业务流程图</p></footer>
    </main>
  );
}
