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
];

export const catalogRegions = ["全部地区", ...new Set(companyCatalog.map((company) => company.region))];
export const catalogNetworkModes = ["全部模式", ...new Set(companyCatalog.map((company) => company.networkMode))];
