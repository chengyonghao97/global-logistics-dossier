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
  identity: Array<[string, string, string]>;
  timeline: Array<{ year: string; title: string; detail: string; evidence: string }>;
  businesses: Array<{ name: string; role: string; signal: string }>;
  fiveYear: Array<[string, string, string, string, string, string]>;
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
    identity: [
      ["公司定位", "综合物流集团", "以国内速运为利润核心，业务延伸至同城、供应链与国际物流"],
      ["组织方式", "端到端直营", "集团直接组织服务链；与加盟制总部的收入和成本边界不同"],
      ["利润中枢", "速运及大件", "2025年管理口径净利润106.0亿元，约占四项管理口径合计的90.5%"],
      ["网络底座", "陆空仓一体", "111架运营管理全货机、340个国内中转场、逾1,400万平方米全球仓储资源"],
      ["当前阶段", "从扩张转向提效", "资本开支强度下降，集团ROIC代理值连续修复"],
      ["档案口径", "2021—2025", "人民币合并报表；管理分部与法定合并口径分开阅读"],
    ],
    timeline: [
      { year: "2021", title: "并购扩大业务边界", detail: "以145.51亿元取得嘉里物流约51.5%控制权，并自9月28日起并表；供应链及国际化成为集团第二条主线。", evidence: "F0282—F0284" },
      { year: "2022", title: "嘉里物流首个完整并表年", detail: "供应链及国际收入达到878.7亿元、管理口径净利润19.46亿元；集团收入升至2,674.9亿元。", evidence: "F0074 · F0165 · F0009" },
      { year: "2023", title: "货代周期退潮", detail: "供应链及国际收入降至599.8亿元并转亏5.35亿元，说明业务规模并不自动转化为稳定利润。", evidence: "F0075 · F0169" },
      { year: "2024", title: "海外能力进入项目落地期", detail: "公司披露海外供应链项目中标超过100个、落地超过50个；供应链及国际比较口径仍亏损。", evidence: "F0175 · F0290—F0291" },
      { year: "2025", title: "集团效率修复、国际业务扭亏", detail: "收入3,082.3亿元、归母净利润111.2亿元；供应链及国际恢复微利，集团ROIC代理值升至9.64%。", evidence: "F0033—F0034 · F0179 · CALC0094" },
    ],
    businesses: [
      { name: "时效快递与速运大件", role: "利润核心", signal: "2025年时效快递收入1,310.5亿元；速运及大件管理口径净利润106.0亿元" },
      { name: "同城即时配送", role: "邻接业务", signal: "2025年管理口径净利润2.78亿元，已盈利但体量远小于速运" },
      { name: "供应链及国际", role: "第二增长曲线", signal: "收入729.4亿元、净利润1.88亿元，收入平台成立而利润率仅0.26%" },
      { name: "陆空仓网络", role: "共同基础设施", signal: "航空、车辆、中转场与仓网支撑时效和跨业务履约，同时抬高固定成本" },
    ],
    fiveYear: [
      ["营业收入（亿元）", "2,071.9", "2,674.9", "2,584.1", "2,844.2", "3,082.3"],
      ["归母净利润（亿元）", "42.7", "61.7", "82.3", "101.7", "111.2"],
      ["业务量（亿票）", "105.5", "110.7", "119.7", "132.6", "166.3"],
      ["ROE", "6.81%", "7.34%", "9.73%", "11.16%", "11.51%"],
    ],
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
    identity: [
      ["公司定位", "电商快递规模平台", "2025年完成385.17亿件，测算全国份额19.36%"],
      ["组织方式", "合作伙伴网络", "伙伴拥有定价与日常经营自主权；上市公司主要覆盖核心中转干线边界"],
      ["效率核心", "规模密度与干线降本", "单票干线成本由2021年0.52元降至2025年约0.36元"],
      ["收入转向", "企业客户直服", "企业客户收入占比由2023年8.6%升至2025年28.3%"],
      ["当前阶段", "规模领先、结构重构", "传统网络降本仍在，但新增取派成本压低合并利润率"],
      ["档案口径", "2021—2025", "人民币合并口径；不把上市公司效率外推为合作伙伴全网ROIC"],
    ],
    timeline: [
      { year: "2021", title: "规模基座形成", detail: "全年包裹量222.89亿件，单票干线成本0.52元；后续五年的核心主线是密度增长与单位成本下降。", evidence: "F0034 · F0046" },
      { year: "2022", title: "件量继续扩张", detail: "包裹量增至243.89亿件，单票干线成本降至0.51元；公司核心网络开始体现更高密度。", evidence: "F0035 · F0047" },
      { year: "2023", title: "客户结构开始变化", detail: "包裹量302.02亿件；企业客户占快递服务收入8.6%，网络伙伴仍贡献91.4%。", evidence: "F0036 · F0087 · F0090" },
      { year: "2024", title: "规模与现金流继续增长", detail: "包裹量340.10亿件；企业客户占比升至14.9%，自由现金流代理值55.29亿元。", evidence: "F0037 · F0091 · CALC0029" },
      { year: "2025", title: "从传统网络向直服重构", detail: "包裹量385.17亿件但份额微降；企业客户占比升至28.3%，约55亿元新增成本来自服务大客户。", evidence: "F0092 · F0096 · CALC0039 · F0085" },
    ],
    businesses: [
      { name: "网络伙伴服务", role: "传统收入核心", signal: "占快递服务收入比重从2023年91.4%降至2025年71.7%" },
      { name: "企业客户直服", role: "增长与重构变量", signal: "2025年占比28.3%、收入增长111.8%，同时带来显著取派服务成本" },
      { name: "中转与干线网络", role: "效率底座", signal: "干线及中转成本率继续改善，是规模优势可被直接观察的部分" },
      { name: "合作伙伴端", role: "关键边界外经济体", signal: "伙伴利润、现金流、退出率和末端派费披露不足，是档案最大缺口" },
    ],
    fiveYear: [
      ["包裹量（亿件）", "222.89", "243.89", "302.02", "340.10", "385.17"],
      ["合并收入／件", "1.36元", "1.45元", "1.27元", "1.30元", "1.27元"],
      ["单票干线成本", "0.52元", "0.51元", "0.45元", "0.41元", "约0.36元"],
      ["单票营业利润", "0.25元", "0.32元", "0.33元", "0.35元", "0.27元"],
    ],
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
    identity: [
      ["公司定位", "全球综合物流集团", "覆盖时限快递、货代、合同物流、电商物流及德国邮政包裹"],
      ["组织方式", "五个经营分部", "不同网络拥有不同资本强度、周期暴露与利润率"],
      ["利润中枢", "Express", "2025年EBIT 31.62亿欧元，相当于集团EBIT的51.81%"],
      ["全球边界", "220+国家和地区监管", "网络覆盖也是贸易、制裁、海关、IT与碳成本的暴露面"],
      ["当前阶段", "疫情高点后修复", "2025年收入下降但EBIT率由6.99%回升至7.37%"],
      ["档案口径", "2021—2025", "欧元合并报表；2021—2024为2025年报列示的调整后比较数"],
    ],
    timeline: [
      { year: "2021", title: "高景气盈利期", detail: "收入817.47亿欧元、EBIT 79.78亿欧元，EBIT率9.76%，处于五年较高水平。", evidence: "F0001—F0004 · CALC0001" },
      { year: "2022", title: "五年周期高点", detail: "收入944.36亿欧元、EBIT 84.36亿欧元，均为五年峰值；这一基数不宜外推为常态。", evidence: "F0006—F0009" },
      { year: "2023", title: "高运价周期退潮", detail: "收入回落至817.58亿欧元，EBIT降至63.43亿欧元；集团进入利润率重新定价阶段。", evidence: "F0011—F0014" },
      { year: "2024", title: "利润率触底", detail: "收入841.86亿欧元、EBIT 58.86亿欧元，五年EBIT率低点为6.99%。", evidence: "F0016—F0019 · CALC0004" },
      { year: "2025", title: "组合韧性开始显现", detail: "收入下降1.58%而EBIT增长3.69%；三个分部增量扣除货代下降后形成84百万欧元单年净对冲。", evidence: "CALC0006—0007 · CALC0033" },
    ],
    businesses: [
      { name: "Express", role: "利润中枢", signal: "外部收入238.05亿欧元，EBIT率代理值13.28%" },
      { name: "Global Forwarding, Freight", role: "周期敏感业务", signal: "外部收入173.02亿欧元；2025年较低货运费率压低收入与利润" },
      { name: "Supply Chain", role: "合同物流稳定器", signal: "外部收入176.89亿欧元、EBIT 11.61亿欧元" },
      { name: "eCommerce + 德国邮政包裹", role: "区域与产品补充", signal: "2025年两项EBIT合计14.11亿欧元，对冲部分货代承压" },
    ],
    fiveYear: [
      ["收入（百万欧元）", "81,747", "94,436", "81,758", "84,186", "82,855"],
      ["EBIT（百万欧元）", "7,978", "8,436", "6,343", "5,886", "6,103"],
      ["EBIT率", "9.76%", "8.93%", "7.76%", "6.99%", "7.37%"],
      ["自由现金流（百万欧元）", "4,092", "3,067", "2,942", "2,944", "2,295"],
    ],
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
        <nav className="profile-jumps" aria-label="档案章节导航">
          <a href="#identity">公司身份</a><a href="#trajectory">发展轨迹</a><a href="#businesses">业务组合</a><a href="#financials">五年读数</a><a href="#questions">核心问题</a>
        </nav>
      </section>

      <section className="profile-section profile-identity" id="identity" aria-labelledby="identity-title">
        <div className="profile-section-title"><span>01 / 公司身份</span><h2 id="identity-title">先理解它是谁</h2></div>
        <div className="identity-grid">
          {profile.identity.map(([label, value, note]) => <article key={label}><span>{label}</span><strong>{value}</strong><p>{note}</p></article>)}
        </div>
      </section>

      <section className="profile-section profile-trajectory" id="trajectory" aria-labelledby="trajectory-title">
        <div className="profile-section-title"><span>02 / 发展轨迹</span><h2 id="trajectory-title">2021—2025 发生了什么</h2></div>
        <div className="timeline-list">
          {profile.timeline.map((item) => <article key={item.year}><time>{item.year}</time><div><h3>{item.title}</h3><p>{item.detail}</p><small>证据：{item.evidence}</small></div></article>)}
        </div>
      </section>

      <section className="profile-section" id="businesses" aria-labelledby="businesses-title">
        <div className="profile-section-title"><span>03 / 业务组合</span><h2 id="businesses-title">收入、利润与网络角色</h2></div>
        <div className="business-table" role="table" aria-label={`${profile.name}业务组合`}>
          <div className="business-head" role="row"><span>业务</span><span>组合角色</span><span>2025经济信号</span></div>
          {profile.businesses.map((item) => <div className="business-row" role="row" key={item.name}><strong>{item.name}</strong><span>{item.role}</span><p>{item.signal}</p></div>)}
        </div>
      </section>

      <section className="profile-section profile-financials" id="financials" aria-labelledby="financials-title">
        <div className="profile-section-title"><span>04 / 五年读数</span><h2 id="financials-title">看趋势，不只看一年</h2></div>
        <div className="table-scroll"><table className="five-year-table"><thead><tr><th>指标</th>{["2021", "2022", "2023", "2024", "2025"].map((year) => <th key={year}>{year}</th>)}</tr></thead><tbody>
          {profile.fiveYear.map(([label, ...values]) => <tr key={label}><th>{label}</th>{values.map((value, index) => <td key={`${label}-${index}`}>{value}</td>)}</tr>)}
        </tbody></table></div>
        <p className="table-note">数字按档案统一展示单位整理；研究计算与代理值不等同于公司法定披露指标，具体口径见下方证据边界。</p>
      </section>

      <section className="profile-section profile-metrics" aria-labelledby="metrics-title">
        <div className="profile-section-title"><span>05 / 指标卡</span><h2 id="metrics-title">2025 核心读数</h2></div>
        <div className="profile-metric-grid">
          {profile.metrics.map(([label, value, note]) => <div key={label}><span>{label}</span><strong>{value}</strong><small>{note}</small></div>)}
        </div>
      </section>

      <section className="profile-section" id="questions" aria-labelledby="questions-title">
        <div className="profile-section-title"><span>06 / 直接回答</span><h2 id="questions-title">核心商业问题</h2></div>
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
        <div className="profile-section-title"><span>07 / 后续跟踪</span><h2 id="watch-title">未来应看什么</h2></div>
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
