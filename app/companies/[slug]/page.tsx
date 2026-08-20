import type { Metadata } from "next";
import { notFound } from "next/navigation";

type Profile = {
  name: string;
  englishName: string;
  code: string;
  market: string;
  model: string;
  accent: string;
  thesis: string;
  metrics: Array<[string, string, string]>;
  questions: Array<{ question: string; answer: string; evidence: string }>;
  watchlist: string[];
  boundary: string;
  closure: string;
};

const profiles: Record<string, Profile> = {
  "sf-holding": {
    name: "顺丰控股", englishName: "SF Holding", code: "LOG-CN-EXP-001", market: "中国 · 综合物流", model: "端到端直营", accent: "sf",
    thesis: "顺丰已经具备综合物流公司的业务边界，但利润核心仍是以直营组织、时效网络和航空能力支撑的高端速运。当前最重要的矛盾，是业务量快速增长与票均收入下降并存，而供应链及国际业务尚未形成与收入规模相称的利润。",
    metrics: [["2025 营业收入", "3,082.3 亿元", "+8.4%"], ["归母净利润", "111.2 亿元", "+9.3%"], ["自由现金流代理", "180.5 亿元", "经营现金流减现金资本开支"], ["ROIC 代理值", "9.64%", "2022 年为 6.53%"], ["速运物流业务量", "166.3 亿票", "+25.4%"], ["票均收入", "13.7 元／票", "-11.7%"]],
    questions: [
      { question: "它更像快递公司还是综合供应链公司？", answer: "组织边界上是综合物流公司，经济实质仍由速运驱动。供应链及国际收入规模已经成立，但2025年管理口径净利率仅0.26%，利润引擎尚未成立。", evidence: "F0072 · F0077 · F0177 · F0179" },
      { question: "真正的壁垒是什么？", answer: "不是单一飞机或网点，而是直营组织、陆空网络、时效产品与高价值客户形成的闭环。2025年末运营管理111架全货机，其中90架自有。", evidence: "F0208—F0211 · F0302 · F0304—F0305" },
      { question: "增长质量如何？", answer: "收入和利润继续增长，但业务量增长25.4%的同时票均收入下降11.7%。产品结构会影响均价，因此不能简单写成“以价换量”，但价格与结构是首要监测项。", evidence: "F0033—F0034 · F0057—F0060" },
      { question: "现金能覆盖投入和债务吗？", answer: "经营现金流可以覆盖常规资本开支，经营自我造血成立；但年末现金下降、含租赁核心净债务代理值上升，不能据此判断资产负债表没有压力。", evidence: "F0036 · F0045 · F0067 · F0082 · F0131" },
    ],
    watchlist: ["票均收入与时效件收入增速", "人工成本率和网络利用率", "供应链及国际分部利润率", "KLN商誉减值安全垫", "集团及分部ROIC"],
    boundary: "集团ROIC为研究代理值，只适合观察趋势；缺少分部投入资本与资本成本，不能证明飞机、枢纽或中转场单项创造经济利润。KLN协同活动存在，但交叉销售、成本节约与剔除运价后的回报仍无法完整拆分。",
    closure: "4份正式报告 · 308条递归依赖 · 独立复核通过",
  },
  "zto-express": {
    name: "中通快递", englishName: "ZTO Express", code: "LOG-CN-EXP-002", market: "中国 · 电商快递", model: "合作伙伴网络", accent: "zto",
    thesis: "中通仍是国内快递规模龙头，核心中转干线效率和公司现金创造能力成立；但2025年没有继续扩大份额，大客户直服成本吞噬了传统网络降本收益，而合作伙伴经济健康仍不可见。",
    metrics: [["2025 包裹量", "385.17 亿件", "+13.3%"], ["全国份额代理", "19.36%", "同比约 -0.07 个百分点"], ["营业利润率", "21.33%", "上市公司合并口径"], ["自由现金流代理", "58.68 亿元", "连续三年为正"], ["单票干线成本", "约 0.36 元", "2021 年为 0.52 元"], ["资本开支强度", "12.42%", "公司披露约数"]],
    questions: [
      { question: "中通是否仍有规模优势？", answer: "有。2025年包裹量385.17亿件，测算全国份额19.36%，仍高于圆通、申通和韵达；但份额较2024年小幅下降，领先没有继续扩大。", evidence: "F0096 · F0098 · F0101 · F0119 · CALC0036—0039" },
      { question: "规模是否转化为成本优势？", answer: "核心网络层面是。单票干线成本持续下降，资产密度代理值提高；但这些指标只覆盖上市公司边界，不是包含合作伙伴资本的全网ROIC。", evidence: "CALC0001—0030" },
      { question: "2025年利润率为何下降？", answer: "干线与中转成本率继续改善，但大客户直服等其他成本显著增加，传统网络节省没有转化为合并毛利提升。", evidence: "F0083—F0092 · CALC0051—0053" },
      { question: "合作伙伴网络是否健康？", answer: "证据不足。公司披露融资应收款没有重大违约，但没有披露合作伙伴完整利润、现金流、退出率和末端派费。", evidence: "F0095 · F0117—F0118" },
    ],
    watchlist: ["件量增速相对行业增速", "企业客户收入与独立毛利", "单票其他营业成本", "合作伙伴退出与融资应收逾期", "公司自由现金流与物业设备周转"],
    boundary: "上市公司利润率和现金流不能代表合作伙伴端完整经营回报。已批准记录未提供合作伙伴端投入资本，因此不制作全网ROIC，也不把公司层面的轻资产直接解释为全网效率。",
    closure: "1份正式报告 · 163条递归依赖 · 独立复核通过",
  },
  "dhl-group": {
    name: "DHL Group", englishName: "DHL Group", code: "LOG-DE-GLB-001", market: "德国 · 全球综合物流", model: "五个经营分部", accent: "dhl",
    thesis: "DHL的核心优势不是某一条运输线路，而是Express、货代、合同物流、跨境电商和德国邮政包裹五个网络的组合。2025年收入下降而EBIT增长，但Express仍是利润中枢。",
    metrics: [["2025 收入", "828.55 亿欧元", "-1.58%"], ["EBIT", "61.03 亿欧元", "+3.69%"], ["EBIT率", "7.37%", "2024 年为 6.99%"], ["公司 ROIC", "13.9%", "管理WACC为8.5%"], ["自由现金流", "22.95 亿欧元", "含并购处置"], ["分部净对冲", "84 百万欧元", "仅限2025单年"]],
    questions: [
      { question: "多元化是否真正抗周期？", answer: "2025年观察到一定对冲：Supply Chain、eCommerce和德国邮政包裹的EBIT增量扣除货代下降后形成84百万欧元净对冲；单年结果不能外推所有周期。", evidence: "F0063—F0066 · CALC0029—0034" },
      { question: "主要利润来自哪里？", answer: "Express。2025年EBIT为31.62亿欧元，按外部收入计算的EBIT率约13.28%，明显高于其他分部。", evidence: "F0030—F0044 · CALC0019—0023" },
      { question: "资本回报是否健康？", answer: "公司报告ROIC为13.9%，高于统一管理用WACC 8.5%约5.4个百分点；该WACC是管理口径，不是市场实时估算。", evidence: "F0025—F0028 · F0060 · CALC0026" },
      { question: "现金创造是否与利润同步？", answer: "经营现金流成立，但FCF必须区分含并购处置的22.95亿欧元和剔除后的32亿欧元，不能把后者直接当作最终可分配现金。", evidence: "F0014—F0015 · F0022 · F0029 · CALC0008" },
    ],
    watchlist: ["Express TDI货量", "货代收入与利润率", "公司ROIC相对管理门槛", "自由现金流口径与净债务", "贸易、IT、海关和碳成本"],
    boundary: "2021—2024五年比较数据是2025年报列示的调整后比较数。与UPS和FedEx的币种、财年及业务组合不同，集团利润率只能方向比较，不能直接证明单件效率或网络质量高低。",
    closure: "1份正式报告 · 100条递归依赖 · 独立复核通过",
  },
};

export function generateStaticParams() {
  return Object.keys(profiles).map((slug) => ({ slug }));
}

export function getCompanyMetadata(slug: string): Metadata {
  const profile = profiles[slug];
  if (!profile) return {};
  const title = `${profile.name}商业档案｜Logistics Dossier`;
  const description = profile.thesis;
  return {
    title, description,
    openGraph: { title, description, type: "article", images: [] },
    twitter: { card: "summary", title, description, images: [] },
  };
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return getCompanyMetadata(slug);
}

export function CompanyProfile({ slug }: { slug: string }) {
  const profile = profiles[slug];
  if (!profile) notFound();

  return (
    <main className={`profile-page ${profile.accent}`}>
      <header className="profile-nav">
        <a className="brand" href="/" aria-label="返回全球物流公司档案索引"><span className="brand-mark">LD</span><span><strong>LOGISTICS DOSSIER</strong><small>VERIFIED COMPANY RESEARCH</small></span></a>
        <a className="back-link" href="/">← 返回公司索引</a>
      </header>

      <section className="profile-hero">
        <div className="profile-breadcrumb">档案索引 / {profile.code} / 正式发布</div>
        <div className="profile-title-row">
          <div><p>{profile.market}</p><h1>{profile.name}</h1><span>{profile.englishName} · {profile.model}</span></div>
          <div className="profile-seal">独立复核<br /><b>通过</b></div>
        </div>
        <p className="profile-thesis">{profile.thesis}</p>
        <a className="jump-link" href="#questions">阅读核心商业问题 ↓</a>
      </section>

      <section className="profile-section profile-metrics" aria-labelledby="metrics-title">
        <div className="profile-section-title"><span>01 / 指标卡</span><h2 id="metrics-title">2025 核心读数</h2></div>
        <div className="profile-metric-grid">
          {profile.metrics.map(([label, value, note]) => <div key={label}><span>{label}</span><strong>{value}</strong><small>{note}</small></div>)}
        </div>
      </section>

      <section className="profile-section" id="questions" aria-labelledby="questions-title">
        <div className="profile-section-title"><span>02 / 直接回答</span><h2 id="questions-title">核心商业问题</h2></div>
        <div className="question-list">
          {profile.questions.map((item, index) => (
            <article key={item.question}>
              <span className="question-number">{String(index + 1).padStart(2, "0")}</span>
              <div><h3>{item.question}</h3><p>{item.answer}</p><small>证据：{item.evidence}</small></div>
            </article>
          ))}
        </div>
      </section>

      <section className="profile-section profile-watch" aria-labelledby="watch-title">
        <div className="profile-section-title"><span>03 / 后续跟踪</span><h2 id="watch-title">未来应看什么</h2></div>
        <ol>{profile.watchlist.map((item, index) => <li key={item}><b>{String(index + 1).padStart(2, "0")}</b>{item}</li>)}</ol>
      </section>

      <section className="profile-boundary">
        <span>证据边界</span><p>{profile.boundary}</p><footer><i />{profile.closure}</footer>
      </section>

      <footer className="profile-footer"><a href="/">查看其他公司</a><a href="/#comparison">进入横向比较 →</a></footer>
    </main>
  );
}

export default async function CompanyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <CompanyProfile slug={slug} />;
}
