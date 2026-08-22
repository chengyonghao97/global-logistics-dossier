export type EnglishCompanySummary = {
  name: string;
  localName: string;
  code: string;
  market: string;
  model: string;
  accent: "sf" | "zto" | "dhl";
  thesis: string;
  stage: string;
  why: string;
  metrics: Array<[string, string, string]>;
  strengths: Array<[string, string]>;
  risks: Array<[string, string]>;
  questions: Array<[string, string]>;
  watchlist: string[];
  boundary: string;
};

export const englishCompanySummaries: Record<string, EnglishCompanySummary> = {
  "sf-holding": {
    name: "SF Holding", localName: "顺丰控股", code: "LOG-CN-EXP-001", market: "China · Integrated logistics", model: "End-to-end direct network", accent: "sf",
    thesis: "SF has the operating boundary of an integrated logistics group, but domestic express and freight remain its economic core. The central question is whether rapid volume growth can offset lower revenue per parcel and the fixed cost of a heavy network while international logistics develops a meaningful profit pool.",
    stage: "From portfolio expansion to proof of international returns and capital efficiency",
    why: "SF combines direct operations, aviation, ground hubs and integrated logistics inside one listed group, making it a useful case for studying how service quality translates into cash flow and returns on capital.",
    metrics: [["2025 revenue", "RMB 308.23bn", "+8.4%"], ["Net profit attributable", "RMB 11.12bn", "+9.3%"], ["ROIC proxy", "9.64%", "6.53% in 2022"], ["Express volume", "16.63bn", "+25.4%"], ["Revenue per parcel", "RMB 13.7", "-11.7%"]],
    strengths: [["Direct service loop", "Centralized operating control supports consistent service and time-definite delivery."], ["Integrated air and ground network", "The group managed 111 freighters at year-end 2025, including 90 owned aircraft."], ["Cash and return recovery", "The research FCF proxy reached RMB 18.05bn and the group ROIC proxy improved to 9.64%."]],
    risks: [["Volume versus price", "Parcel volume rose 25.4% while revenue per parcel fell 11.7%; mix effects still need to be separated from price."], ["International profitability", "Supply chain and international revenue is material, but its management-account net margin was only 0.26%."], ["Return on a heavy network", "Group-level returns do not prove that individual aircraft, hubs or sorting centers earn economic profit."]],
    questions: [["Is SF still primarily an express company?", "Its operating boundary is broader, but the profit engine remains domestic express and freight."], ["What is the moat?", "The moat is the closed loop between direct operations, air-ground assets, time-definite products and higher-value customers—not any single asset."], ["Is growth high quality?", "Revenue and profit grew, but the divergence between parcel volume and revenue per parcel makes price and mix the first monitoring priority."]],
    watchlist: ["Revenue per parcel and time-definite product growth", "Labor cost ratio and network utilization", "Supply chain and international margin", "KLN goodwill headroom", "Group and segment returns on capital"],
    boundary: "This is an English research summary, not a line-by-line translation of the full Chinese dossier. The group ROIC is a research proxy and cannot establish returns on individual network assets.",
  },
  "zto-express": {
    name: "ZTO Express", localName: "中通快递", code: "LOG-CN-EXP-002", market: "China · E-commerce express", model: "Partner network", accent: "zto",
    thesis: "ZTO remains a scale leader in Chinese e-commerce delivery. Its core sorting and line-haul efficiency and listed-company cash generation are supported by evidence, but partner economics remain largely invisible and the cost of direct service to enterprise customers weakened the 2025 profit model.",
    stage: "From infrastructure-led scale expansion to customer mix and profit-model redesign",
    why: "ZTO separates the listed company’s core sorting and line-haul assets from local pickup and delivery partners, making it a key case for understanding network density, accounting boundaries and partner economics.",
    metrics: [["2025 parcel volume", "38.52bn", "Scale leader"], ["Market share proxy", "19.36%", "Research calculation"], ["FCF proxy", "RMB 5.87bn", "Positive for three years"], ["Enterprise customers", "28.3%", "Higher direct-service cost"], ["Voting control", "78.7%", "Founder-controlled"]],
    strengths: [["Volume and density", "Parcel scale supports utilization across sorting hubs and line-haul routes."], ["Core network cost", "Line-haul cost per parcel fell from RMB 0.52 in 2021 to about RMB 0.36 in 2025."], ["Listed-company cash generation", "The 2025 research FCF proxy was RMB 5.87bn."]],
    risks: [["Invisible partner economics", "Partner profitability, cash flow, churn and last-mile fees are not sufficiently disclosed."], ["Enterprise-customer cost", "The increase in direct enterprise business absorbed part of the savings from the traditional network."], ["Structure and compliance", "VIE control, land-title issues and delivery regulation remain structural risks."]],
    questions: [["Does the listed-company margin represent the whole network?", "No. Partner operating returns and invested capital sit partly outside the consolidated boundary."], ["Where does the cost advantage come from?", "Parcel density, standardized hubs, line-haul utilization and automation support the core network advantage."], ["What changed in 2025?", "Market share did not expand, while the mix shifted toward enterprise customers with a different service and cost structure."]],
    watchlist: ["Parcel growth relative to the industry", "Enterprise-customer revenue and gross profit", "Other operating cost per parcel", "Partner network health", "Capital allocation and shareholder returns"],
    boundary: "This English page is a research summary. Listed-company margins and cash flow cannot be extended to the complete partner network, whose invested capital and operating returns are not fully visible.",
  },
  "dhl-group": {
    name: "DHL Group", localName: "DHL Group", code: "LOG-DE-GLB-001", market: "Germany · Global logistics", model: "Five-division integrated network", accent: "dhl",
    thesis: "DHL combines five logistics divisions with different cycles and capital profiles. Express remains the earnings center; portfolio breadth can offset shocks in a single year, but one year of segment offset should not be extrapolated into permanent resilience.",
    stage: "Managing a global portfolio through trade, freight and carbon-cost volatility",
    why: "DHL provides a broad listed-company view of global express, forwarding, contract logistics, e-commerce and post, making it a useful benchmark for portfolio resilience and capital allocation across logistics cycles.",
    metrics: [["2025 revenue", "EUR 82.86bn", "Five divisions"], ["Company ROIC", "13.9%", "Above management hurdle"], ["Segment net offset", "EUR 84m", "Research calculation"], ["Express role", "Profit center", "Primary earnings engine"], ["Geographic reach", "Global", "Complex cycle exposure"]],
    strengths: [["Global network breadth", "Five divisions provide customer, product and geographic diversification."], ["Express earnings engine", "Time-definite international express remains the group’s central profit pool."], ["Capital discipline", "Company ROIC remained above the management threshold in 2025."]],
    risks: [["Trade and freight cycle", "Express and forwarding remain exposed to global volume, yield and freight-rate changes."], ["Portfolio complexity", "Different accounting and capital profiles can obscure segment-level economic returns."], ["Regulation and carbon cost", "Trade compliance and decarbonization investment are structural operating constraints."]],
    questions: [["Does breadth guarantee resilience?", "No. The 2025 segment offset is evidence for that year, not for every cycle."], ["What anchors group profitability?", "Express remains the principal earnings center despite the breadth of the portfolio."], ["Can DHL be directly ranked against SF or ZTO?", "Only selectively. Geography, service mix, accounting boundaries and currency differ materially."]],
    watchlist: ["Express shipment volume and yield", "Forwarding cycle and conversion", "Free-cash-flow definition", "Net debt", "Trade compliance and carbon cost"],
    boundary: "This English page is a concise research summary. The observed 2025 segment offset cannot be generalized to all cycles, and group-margin comparisons with SF or ZTO are directional only.",
  },
};
