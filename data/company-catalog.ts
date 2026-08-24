export type CompanyCatalogItem = {
  id: string;
  index: string;
  code: string;
  name: string;
  englishName: string;
  country: string;
  region: "中国" | "欧洲" | "北美" | "亚洲其他" | "其他";
  market: string;
  model: string;
  networkMode: "直营网络" | "合作伙伴网络" | "综合网络";
  accent: "sf" | "zto" | "dhl";
  founded: string;
  founder: string;
  listing: string;
  tags: string[];
  updated: string;
  thesis: string;
  question: string;
  metrics: Array<[string, string]>;
  watch: string;
  evidence: string;
  languages: { zh: "full"; en: "summary" | "full" };
};

export const companyCatalog: CompanyCatalogItem[] = [
  {
    id: "sf-holding", index: "01", code: "LOG-CN-EXP-001", name: "顺丰控股", englishName: "SF Holding",
    country: "中国", region: "中国", market: "中国 · 深圳", model: "综合物流 / 快递 / 航空货运", networkMode: "直营网络", accent: "sf",
    founded: "1993", founder: "王卫", listing: "002352.SZ / 6936.HK", tags: ["直营", "航空", "供应链", "国际化"], updated: "2026-08-21",
    thesis: "中国直营快递网络代表，时效能力突出，但重资产与价格竞争持续影响利润弹性。",
    question: "高质量放量能否抵消票均收入下降与重网络成本？",
    metrics: [["2025 收入", "3,082.3 亿元"], ["ROIC 代理值", "9.64%"], ["全货机", "管理 111 / 自有 90"]],
    watch: "票均收入、人工成本率、国际业务利润、网络利用率", evidence: "4 份正式报告 · 308 条发布依赖",
    languages: { zh: "full", en: "summary" },
  },
  {
    id: "zto-express", index: "02", code: "LOG-CN-EXP-002", name: "中通快递", englishName: "ZTO Express",
    country: "中国", region: "中国", market: "中国 · 上海", model: "电商快递 / 合作伙伴网络", networkMode: "合作伙伴网络", accent: "zto",
    founded: "2002", founder: "赖梅松", listing: "NYSE ZTO / 2057.HK", tags: ["加盟网络", "电商件", "中转干线", "VIE"], updated: "2026-08-21",
    thesis: "中国电商快递规模平台，核心网络效率领先，但伙伴端经济与大客户直服成本仍是关键变量。",
    question: "规模和成本优势能否继续转化为利润与现金？",
    metrics: [["2025 包裹量", "385.17 亿件"], ["全国份额代理", "19.36%"], ["自由现金流代理", "58.68 亿元"]],
    watch: "相对行业增速、企业客户毛利、单票其他成本、伙伴健康", evidence: "1 份正式报告 · 163 条发布依赖",
    languages: { zh: "full", en: "summary" },
  },
  {
    id: "dhl-group", index: "03", code: "LOG-DE-GLB-001", name: "DHL Group", englishName: "DHL Group",
    country: "德国", region: "欧洲", market: "德国 · 波恩", model: "全球综合物流 / 五分部", networkMode: "综合网络", accent: "dhl",
    founded: "1969 / 1995", founder: "Dalsey · Hillblom · Lynn（品牌）", listing: "Frankfurt / Xetra · DHL", tags: ["全球网络", "快递", "货代", "合同物流"], updated: "2026-08-21",
    thesis: "由德国邮政母体与DHL品牌合流形成的全球物流集团，组合广度是壁垒，也带来复杂周期暴露。",
    question: "全球网络能否在贸易流变化下持续创造超额回报？",
    metrics: [["2025 收入", "828.55 亿欧元"], ["公司 ROIC", "13.9%"], ["分部净对冲", "84 百万欧元"]],
    watch: "Express 货量、货代周期、净债务、贸易与碳成本", evidence: "1 份正式报告 · 100 条发布依赖",
    languages: { zh: "full", en: "summary" },
  },
  {
    id: "jd-logistics", index: "04", code: "LOG-CN-SCM-003", name: "京东物流", englishName: "JD Logistics",
    country: "中国", region: "中国", market: "中国 · 北京", model: "一体化供应链 / 仓配 / 即时配送", networkMode: "直营网络", accent: "sf",
    founded: "2012", founder: "刘强东（京东体系）", listing: "2618.HK", tags: ["仓配一体", "供应链", "即时配送", "自动化"], updated: "2026-08-23",
    thesis: "把仓储、运输、配送和技术装进同一履约链条，外部客户与海外增长正在检验新增投入的回报。",
    question: "规模增长能否在即时配送与海外扩张中保持利润质量？",
    metrics: [["2025 收入", "2,171.5 亿元"], ["外部供应链收入", "359 亿元"], ["朗柱自动化仓", "20+ 座"]],
    watch: "外部客户、即时配送成本、海外仓利用率、资本开支", evidence: "公司档案 · 官方年报基线",
    languages: { zh: "full", en: "summary" },
  },
  {
    id: "cainiao", index: "05", code: "LOG-CN-PLT-004", name: "菜鸟", englishName: "Cainiao",
    country: "中国", region: "中国", market: "中国 · 杭州", model: "全球电商物流 / 平台协同", networkMode: "综合网络", accent: "dhl",
    founded: "2013", founder: "阿里巴巴及合作伙伴", listing: "未独立上市", tags: ["跨境", "海外仓", "平台", "电商生态"], updated: "2026-08-23",
    thesis: "以跨境干线、海外仓、末端和商家系统组织电商履约，收入增长与利润收缩并存。",
    question: "撤回上市后，跨境规模能否转化为更稳定的集团回报？",
    metrics: [["FY2025 收入", "1,012.7 亿元"], ["调整 EBITA", "3.02 亿元"], ["同比变化", "收入 +2%"]],
    watch: "跨境利润率、海外仓利用率、集团业务边界", evidence: "公司档案 · 阿里分部披露",
    languages: { zh: "full", en: "summary" },
  },
  {
    id: "jt-express", index: "06", code: "LOG-CN-EXP-005", name: "极兔速递", englishName: "J&T Express",
    country: "中国 / 印度尼西亚", region: "亚洲其他", market: "亚洲 · 13 国", model: "跨市场电商快递", networkMode: "合作伙伴网络", accent: "zto",
    founded: "2015", founder: "李杰", listing: "1519.HK", tags: ["东南亚", "电商件", "区域复制", "跨境"], updated: "2026-08-23",
    thesis: "东南亚先发网络与中国规模件量叠加，形成少见的跨新兴市场快递平台。",
    question: "东南亚利润改善能否覆盖中国价格竞争与新市场投入？",
    metrics: [["2025 收入", "122 亿美元"], ["包裹量", "301.3 亿件"], ["调整净利润", "4.25 亿美元"]],
    watch: "东南亚单票利润、中国单票收入、新市场盈亏平衡", evidence: "公司档案 · 2025 年报基线",
    languages: { zh: "full", en: "summary" },
  },
  {
    id: "yto-express", index: "07", code: "LOG-CN-EXP-006", name: "圆通速递", englishName: "YTO Express",
    country: "中国", region: "中国", market: "中国 · 上海", model: "电商快递 / 航空 / 国际物流", networkMode: "合作伙伴网络", accent: "zto",
    founded: "2000", founder: "喻会蛟、张小娟", listing: "600233.SH", tags: ["加盟网络", "航空", "电商件", "国际化"], updated: "2026-08-23",
    thesis: "自营枢纽干线与加盟末端形成规模网络，自有航空为时效和国际业务提供差异化选项。",
    question: "现金增长能否转化为伙伴健康和航空资产回报？",
    metrics: [["2025 收入", "752.8 亿元"], ["归母净利润", "43.2 亿元"], ["经营现金流", "78.5 亿元"]],
    watch: "单票经济、伙伴稳定、航空利用率、国际利润", evidence: "公司档案 · 2025 年报基线",
    languages: { zh: "full", en: "summary" },
  },
  {
    id: "full-truck-alliance", index: "08", code: "LOG-CN-PLT-007", name: "满帮集团", englishName: "Full Truck Alliance",
    country: "中国", region: "中国", market: "中国 · 贵阳", model: "数字货运 / 双边撮合平台", networkMode: "综合网络", accent: "dhl",
    founded: "2017", founder: "张晖", listing: "NYSE: YMM", tags: ["数字货运", "平台", "整车", "AI"], updated: "2026-08-23",
    thesis: "通过货主与司机双边网络完成干线货运撮合，交易服务正在成为更重要的变现方式。",
    question: "高增长与高利润能否同时改善司机生态和履约质量？",
    metrics: [["2025 收入", "124.9 亿元"], ["履约订单", "2.363 亿单"], ["净利润", "44.6 亿元"]],
    watch: "订单、货主月活、交易渗透率、监管与司机生态", evidence: "公司档案 · Form 20-F 基线",
    languages: { zh: "full", en: "summary" },
  },
  {
    id: "ane-logistics", index: "09", code: "LOG-CN-LTL-008", name: "安能物流", englishName: "ANE Logistics",
    country: "中国", region: "中国", market: "中国 · 上海", model: "零担快运 / 伙伴平台", networkMode: "合作伙伴网络", accent: "zto",
    founded: "2010", founder: "秦兴华等", listing: "9956.HK", tags: ["零担", "快运", "加盟网络", "产业物流"], updated: "2026-08-23",
    thesis: "以自营枢纽干线和货运伙伴聚合分散货源，吨位密度是零担网络的核心经济变量。",
    question: "单吨利润改善能否与伙伴生态健康同步？",
    metrics: [["2024 货运量", "1,400 万吨"], ["伙伴及代理", "38,000+"], ["基线", "2024 全年"]],
    watch: "单吨收入成本、伙伴流失、货损时效、现金流", evidence: "公司档案 · 2024 全年基线",
    languages: { zh: "full", en: "summary" },
  },
  {
    id: "ups", index: "10", code: "LOG-US-EXP-002", name: "UPS", englishName: "United Parcel Service",
    country: "美国", region: "北美", market: "美国 · 亚特兰大", model: "全球包裹 / 供应链", networkMode: "直营网络", accent: "sf",
    founded: "1907", founder: "James E. Casey", listing: "NYSE: UPS", tags: ["一体化网络", "航空", "医疗物流", "B2B"], updated: "2026-08-23",
    thesis: "美国地面密度与全球航空网络一体化调度，战略正转向医疗、B2B 和中小企业货流。",
    question: "客户组合重构能否抵消件量下滑和高固定成本？",
    metrics: [["2025 收入", "886.6 亿美元"], ["日均包裹", "2,080 万件"], ["营业利润", "78.7 亿美元"]],
    watch: "美国件量、单件收入、网络重构、医疗物流", evidence: "公司档案 · Form 10-K 基线",
    languages: { zh: "full", en: "summary" },
  },
  {
    id: "fedex", index: "11", code: "LOG-US-EXP-003", name: "FedEx", englishName: "FedEx Corporation",
    country: "美国", region: "北美", market: "美国 · 孟菲斯", model: "全球快递 / 航空 / 地面", networkMode: "直营网络", accent: "zto",
    founded: "1971", founder: "Frederick W. Smith", listing: "NYSE: FDX", tags: ["航空快递", "One FedEx", "分拆", "全球网络"], updated: "2026-08-23",
    thesis: "One FedEx 网络整合与 Freight 分拆同时改变成本结构和报告边界。",
    question: "组织重构后的 FedEx 能否形成可持续的效率提升？",
    metrics: [["FY2026 收入", "947.2 亿美元"], ["资本开支强度", "4.0%"], ["口径", "含 Freight 全年"]],
    watch: "分拆后利润率、整合节省、国际件量、航空利用率", evidence: "公司档案 · FY2026 10-K",
    languages: { zh: "full", en: "summary" },
  },
  {
    id: "maersk", index: "12", code: "LOG-DK-OCE-004", name: "Maersk", englishName: "A.P. Moller - Maersk",
    country: "丹麦", region: "欧洲", market: "丹麦 · 哥本哈根", model: "海运 / 港口 / 综合物流", networkMode: "综合网络", accent: "zto",
    founded: "1904", founder: "A.P. Møller", listing: "MAERSK A / B", tags: ["集装箱", "港口", "Gemini", "端到端"], updated: "2026-08-23",
    thesis: "海运主干、码头和陆侧物流构成端到端拼图，集团利润仍高度受海运周期驱动。",
    question: "物流分部能否形成比海运更稳定的回报？",
    metrics: [["2025 收入", "539.9 亿美元"], ["EBITDA", "95.3 亿美元"], ["EBIT", "35.0 亿美元"]],
    watch: "运价、Gemini 准班率、物流利润率、码头 ROIC", evidence: "公司档案 · 2025 年报基线",
    languages: { zh: "full", en: "summary" },
  },
  {
    id: "kuehne-nagel", index: "13", code: "LOG-CH-FWD-005", name: "Kuehne+Nagel", englishName: "Kuehne+Nagel",
    country: "瑞士", region: "欧洲", market: "瑞士 · Schindellegi", model: "全球货代 / 合同物流", networkMode: "综合网络", accent: "dhl",
    founded: "1890", founder: "August Kühne / Friedrich Nagel", listing: "SIX: KNIN", tags: ["货代", "轻资产", "空运", "海运"], updated: "2026-08-23",
    thesis: "以运力采购规模、客户关系和操作系统组织全球货流，2025 年转换率明显承压。",
    question: "AI 与成本重组能否恢复 EBIT / 毛利转换率？",
    metrics: [["2025 净营业额", "244.8 亿瑞郎"], ["EBIT", "12.42 亿瑞郎"], ["转换率", "14.1%"]],
    watch: "毛利、转换率、单位毛利、AI 提效、自由现金流", evidence: "公司档案 · 2025 年报基线",
    languages: { zh: "full", en: "summary" },
  },
  {
    id: "dsv", index: "14", code: "LOG-DK-FWD-006", name: "DSV", englishName: "DSV A/S",
    country: "丹麦", region: "欧洲", market: "丹麦 · Hedehusene", model: "全球货代 / 并购整合", networkMode: "综合网络", accent: "dhl",
    founded: "1976", founder: "十家丹麦承运商联合", listing: "Nasdaq Copenhagen: DSV", tags: ["货代", "Schenker", "并购", "轻资产"], updated: "2026-08-23",
    thesis: "标准化运营与并购整合构成核心能力，Schenker 交易把公司推入新的规模与杠杆区间。",
    question: "超大型整合能否兑现协同而不损害客户和人才？",
    metrics: [["2025 收入", "2,473.3 亿丹麦克朗"], ["Q4 毛利", "191.2 亿丹麦克朗"], ["Q4 调整 EBIT", "55.9 亿丹麦克朗"]],
    watch: "协同、客户留存、净债务、转换率、整合成本", evidence: "公司档案 · 2025 年报基线",
    languages: { zh: "full", en: "summary" },
  },
  {
    id: "gxo-logistics", index: "15", code: "LOG-US-CTR-007", name: "GXO Logistics", englishName: "GXO Logistics",
    country: "美国", region: "北美", market: "美国 · Greenwich", model: "合同物流 / 仓储自动化", networkMode: "直营网络", accent: "sf",
    founded: "2021", founder: "自 XPO 分拆", listing: "NYSE: GXO", tags: ["合同物流", "仓储", "自动化", "逆向物流"], updated: "2026-08-23",
    thesis: "深度嵌入客户仓内运营，以自动化、劳动力管理和长期合同构成服务壁垒。",
    question: "并购带来的收入增长能否转化为有机增长和现金回报？",
    metrics: [["2025 收入", "131.8 亿美元"], ["净利润", "0.36 亿美元"], ["收入增速", "+12.5%"]],
    watch: "有机增长、现金转换、合同续约、自动化回收、净债务", evidence: "公司档案 · Form 10-K 基线",
    languages: { zh: "full", en: "summary" },
  },
  {
    id: "dp-world", index: "16", code: "LOG-AE-PRT-008", name: "DP World", englishName: "DP World",
    country: "阿联酋", region: "其他", market: "阿联酋 · 迪拜", model: "港口码头 / 海事服务 / 综合物流", networkMode: "综合网络", accent: "dhl",
    founded: "2005", founder: "迪拜港务局与 DPI 合并", listing: "非上市 · 迪拜政府体系", tags: ["港口", "码头", "海事服务", "物流园区"], updated: "2026-08-23",
    thesis: "以港口码头为核心向货代、合同物流和海事服务延伸，关键基础设施与长期资本构成经营底座。",
    question: "港口高回报能否持续支撑陆侧物流扩张与大规模资本开支？",
    metrics: [["2025 收入", "244 亿美元"], ["港口吞吐量", "9,340 万 TEU"], ["调整 EBITDA", "64 亿美元"]],
    watch: "码头利用率、单位箱收入、资本开支、物流分部回报", evidence: "公司档案 · 2025 年报基线",
    languages: { zh: "full", en: "summary" },
  },
  {
    id: "ch-robinson", index: "17", code: "LOG-US-BRK-009", name: "C.H. Robinson", englishName: "C.H. Robinson",
    country: "美国", region: "北美", market: "美国 · Eden Prairie", model: "货运经纪 / 全球货代", networkMode: "合作伙伴网络", accent: "zto",
    founded: "1905", founder: "Charles Henry Robinson", listing: "Nasdaq: CHRW", tags: ["货运经纪", "卡车运力", "轻资产", "AI"], updated: "2026-08-23",
    thesis: "通过庞大的合同承运商网络组织北美卡车货运，核心资产是客户、承运商关系、定价数据和操作能力。",
    question: "AI 提效能否在低迷货运周期中持续扩大净收入转换效率？",
    metrics: [["2025 收入", "162 亿美元"], ["年度货运任务", "3,700 万票"], ["合同承运商", "45 万家"]],
    watch: "每票净收入、卡车运价差、货量、人员生产率、经纪责任", evidence: "公司档案 · 2025 Form 10-K",
    languages: { zh: "full", en: "summary" },
  },
  {
    id: "lineage", index: "18", code: "LOG-US-COLD-010", name: "Lineage", englishName: "Lineage, Inc.",
    country: "美国", region: "北美", market: "美国 · Novi", model: "温控仓储 / 冷链物流 / REIT", networkMode: "直营网络", accent: "sf",
    founded: "2008", founder: "Bay Grove Capital", listing: "Nasdaq: LINE", tags: ["冷链", "温控仓", "食品物流", "REIT"], updated: "2026-08-23",
    thesis: "全球温控仓储平台以冷库容量、网络位置和食品客户关系构成壁垒，仓位利用与电力人工决定经营回报。",
    question: "新建自动化冷库能否在利用率恢复前覆盖高资本和融资成本？",
    metrics: [["2025 收入", "53.55 亿美元"], ["温控仓", "482 座"], ["经济利用率", "81.0%"]],
    watch: "仓位利用率、每托盘收入、电力人工、开发项目爬坡、净债务", evidence: "公司档案 · 2025 Form 10-K",
    languages: { zh: "full", en: "summary" },
  },
];

export const catalogRegions = ["全部地区", ...new Set(companyCatalog.map((company) => company.region))];
export const catalogNetworkModes = ["全部模式", ...new Set(companyCatalog.map((company) => company.networkMode))];
