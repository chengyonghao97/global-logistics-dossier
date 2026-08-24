import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { QuickCompanyProfile } from "../../components/QuickCompanyProfile";
import { quickProfiles } from "../../../data/quick-profiles";
import { CoreBusinessFlow } from "../../components/CoreBusinessFlow";
import { CompanyEventTimeline } from "../../components/CompanyEventTimeline";

export type Profile = {
  name: string;
  englishName: string;
  code: string;
  market: string;
  model: string;
  accent: string;
  thesis: string;
  stage: string;
  whyResearch: string;
  strengths: Array<[string, string, string]>;
  risks: Array<[string, string, string]>;
  identity: Array<[string, string, string]>;
  ownership: Array<{ holder: string; stake: string; control: string }>;
  listings: Array<{ market: string; code: string; date: string; note: string }>;
  timeline: Array<{ year: string; title: string; detail: string; evidence: string }>;
  capitalMoves: Array<{ year: string; title: string; detail: string }>;
  strategyStages: Array<{ period: string; title: string; detail: string }>;
  management: Array<{ name: string; role: string; note: string }>;
  businesses: Array<{ name: string; role: string; signal: string }>;
  networkAssets: Array<[string, string, string]>;
  unitEconomics: Array<[string, string, string]>;
  technology: Array<[string, string, string]>;
  competition: Array<[string, string, string]>;
  relationships: Array<[string, string, string]>;
  scenarios: Array<[string, string, string]>;
  fiveYear: Array<[string, string, string, string, string, string]>;
  metrics: Array<[string, string, string]>;
  questions: Array<{ question: string; answer: string; evidence: string }>;
  watchlist: string[];
  boundary: string;
  closure: string;
  sources: Array<{ label: string; href: string }>;
};

export const profiles: Record<string, Profile> = {
  "sf-holding": {
    name: "顺丰控股", englishName: "SF Holding", code: "LOG-CN-EXP-001", market: "中国 · 综合物流", model: "端到端直营", accent: "sf",
    thesis: "顺丰已经具备综合物流公司的业务边界，但利润核心仍是以直营组织、时效网络和航空能力支撑的高端速运。当前最重要的矛盾，是业务量快速增长与票均收入下降并存，而供应链及国际业务尚未形成与收入规模相称的利润。",
    stage: "从业务拼图扩张，转入国际化兑现与资本效率验证阶段",
    whyResearch: "顺丰把直营组织、航空枢纽、地面网络和综合物流业务放在同一集团边界内，是观察重网络物流公司如何把服务质量转化为现金流与资本回报的代表样本。",
    strengths: [
      ["直营时效闭环", "端到端直营使服务标准与网络调度更集中，监管测试中的满意度与72小时妥投率居前。", "F0302 · F0304—F0305"],
      ["陆空仓一体网络", "运营管理111架全货机、340个国内中转场，并形成覆盖国内外的仓储资源。", "F0208—F0215"],
      ["现金与回报修复", "2025年自由现金流代理值180.5亿元，集团ROIC代理值升至9.64%。", "CALC0094 · 研究报告"],
    ],
    risks: [
      ["量价结构", "业务量增长25.4%的同时票均收入下降11.7%，需要继续拆分价格与产品组合影响。", "F0033—F0034 · F0057—F0060"],
      ["国际利润兑现", "供应链及国际收入已达729.4亿元，但管理口径净利率只有0.26%。", "F0077 · F0179"],
      ["重网络回报", "集团ROIC已修复，但缺少分部投入资本与利用率绝对值，无法证明单项资产回报。", "CALC0091—0094"],
    ],
    identity: [
      ["业务出生", "1993 · 广东顺德", "王卫创办顺丰；业务起源与现上市法律主体不是同一条历史线"],
      ["总部", "中国 · 深圳", "办公地址位于深圳南山区；注册地位于深圳宝安区"],
      ["创始人", "王卫", "创始人、实际控制人、董事长、执行董事、总经理兼首席执行官"],
      ["法律主体", "顺丰控股股份有限公司", "前身为鼎泰新材，2016年完成重大资产重组，2017年更为现名"],
      ["控制方式", "明德控股 + 王卫", "明德控股合计持股48.85%；王卫持有明德控股99.90%并实际控制公司"],
      ["组织边界", "端到端直营", "国内速运为利润核心，业务延伸至同城、供应链与国际物流"],
    ],
    ownership: [
      { holder: "深圳明德控股发展有限公司", stake: "48.85%", control: "控股股东；含直接46.87%及全资子公司玮顺1.98%" },
      { holder: "王卫", stake: "99.90% × 明德控股", control: "创始人及实际控制人，通过明德控股控制顺丰" },
      { holder: "“共同成长”员工持股计划", stake: "3.97%", control: "2025年由明德控股无偿赠与2亿股，用于中长期员工激励" },
    ],
    listings: [
      { market: "深圳证券交易所", code: "002352.SZ", date: "2017-02", note: "通过鼎泰新材重大资产重组进入上市主体，并非传统首次公开发行" },
      { market: "香港联合交易所", code: "6936.HK", date: "2024-11-27", note: "H股主板上市，成为快递物流行业首家A+H上市企业" },
    ],
    timeline: [
      { year: "1993", title: "顺德起步", detail: "顺丰由王卫在广东顺德创办，早期以小规模团队开展快递服务，并在香港设立营业网点。", evidence: "顺丰官网公司介绍与30周年回顾" },
      { year: "2002", title: "总部落在深圳", detail: "总部在深圳设立，业务从区域快递向全国直营网络扩展。", evidence: "顺丰官网发展历程" },
      { year: "2009", title: "自建航空能力", detail: "顺丰航空首架B757全货机入列并开通首条国内货运航线，时效能力开始由专属航空网络支撑。", evidence: "顺丰航空官方历程" },
      { year: "2016—2017", title: "重大重组进入A股", detail: "鼎泰新材置出原资产并购入泰森控股100%股权；2017年更名顺丰控股，王卫成为实际控制人。", evidence: "2025年报第7页 · 2016年报" },
      { year: "2021", title: "嘉里物流并表", detail: "以145.51亿元取得嘉里物流约51.5%控制权，业务边界从国内综合物流明显延伸至全球货代与供应链。", evidence: "F0282—F0284" },
      { year: "2022", title: "鄂州花湖机场投运", detail: "专业货运枢纽进入运营阶段，航空网络从机队能力进一步延伸至枢纽组织能力。", evidence: "顺丰30周年官方回顾" },
      { year: "2024", title: "完成香港上市", detail: "H股在香港联交所上市，建立国际资本平台并为跨境物流扩张募集资金。", evidence: "2025年报第133页" },
      { year: "2025", title: "资本循环与效率阶段", detail: "完成H股配售、可转债发行及物流REIT上市；集团ROIC代理值升至9.64%，供应链及国际恢复微利。", evidence: "2025年报第134—136页 · CALC0094" },
    ],
    capitalMoves: [
      { year: "2016", title: "重大资产置换与发行股份", detail: "泰森控股100%股权注入鼎泰新材，顺丰核心业务进入A股法律主体。" },
      { year: "2021", title: "收购嘉里物流控制权", detail: "支付145.51亿元取得约51.5%权益，改变集团国际货代与供应链业务边界。" },
      { year: "2024", title: "香港H股全球发售", detail: "净募资约56.62亿港元，主要用于国际跨境能力、国内网络与数字化。" },
      { year: "2025", title: "配售、可转债与REIT", detail: "H股配售净募资29.34亿港元、可转债净募资29.09亿港元；物流REIT募集32.90亿元。" },
    ],
    strategyStages: [
      { period: "1993—2008", title: "区域快递 → 全国直营", detail: "用直营网点和统一服务标准建立高时效商务件网络。" },
      { period: "2009—2016", title: "地网 → 陆空一体", detail: "自建货运航空能力，把确定性时效变成可复制的网络产品。" },
      { period: "2017—2020", title: "快递 → 综合物流", detail: "上市后以“1到N”方式扩展快运、冷运、同城和供应链。" },
      { period: "2021—2023", title: "国内综合物流 → 全球供应链", detail: "嘉里物流并表与鄂州枢纽投运扩大国际及重资产边界。" },
      { period: "2024—至今", title: "规模扩张 → 国际化与资本效率", detail: "A+H平台、REIT与数字化提效并行，重点从业务拼图转向利润与资本回报。" },
    ],
    management: [
      { name: "王卫", role: "董事长／总经理／CEO", note: "创始人及实际控制人；同时担任KLN董事会主席" },
      { name: "何捷", role: "执行董事／副总经理／财务负责人", note: "2021年加入顺丰，兼任KLN执行董事及首席战略主管" },
      { name: "甘玲", role: "副总经理／董事会秘书／联席公司秘书", note: "负责资本市场、公司治理与A+H信息披露协同" },
      { name: "李胜", role: "副总经理", note: "自2016年重大重组完成起担任上市公司高级管理人员" },
      { name: "黄偲海、孙海金", role: "副总经理", note: "2025年12月获聘；孙海金同时长期负责顺丰同城" },
    ],
    businesses: [
      { name: "时效快递与速运大件", role: "利润核心", signal: "2025年时效快递收入1,310.5亿元；速运及大件管理口径净利润106.0亿元" },
      { name: "同城即时配送", role: "邻接业务", signal: "2025年管理口径净利润2.78亿元，已盈利但体量远小于速运" },
      { name: "供应链及国际", role: "第二增长曲线", signal: "收入729.4亿元、净利润1.88亿元，收入平台成立而利润率仅0.26%" },
      { name: "陆空仓网络", role: "共同基础设施", signal: "航空、车辆、中转场与仓网支撑时效和跨业务履约，同时抬高固定成本" },
    ],
    networkAssets: [
      ["航空网络", "2025年末运营管理111架全货机，其中90架为顺丰航空自有；航空能力服务于跨区域确定性时效。", "F0208—F0209"],
      ["中转网络", "国内快递及快运中转场340个，海外中转场及分拣场地44个。", "F0211—F0212"],
      ["仓储网络", "全球仓储资源超过1,500座、超过1,400万平方米；“资源”不等同全部自有资产。", "F0213 · F0215"],
      ["网络协同", "超过6,000条城市对直发干线，干支线车辆利用率同比提高8%；未披露利用率绝对值。", "F0272—F0274"],
    ],
    unitEconomics: [
      ["业务量", "2025年速运物流业务量166.3亿票，同比增长25.4%。", "F0033—F0034"],
      ["票均收入", "研究口径13.7元／票，同比下降11.7%；产品结构会影响该指标。", "F0057—F0060"],
      ["投入强度", "现金资本开支95.1亿元，资本开支强度降至3.08%，显示扩张转向存量网络提效。", "F0045 · CALC0099"],
      ["利润集中度", "管理口径下速运及大件净利润106.0亿元，仍是集团主要利润来源。", "F0177—F0180"],
    ],
    technology: [
      ["自动化分拣", "2025年新增约580套自动化分拣设备。", "规模化部署 · F0277"],
      ["网络路由", "超过6,000条城市对直发干线支持减少中转与提升时效；投资回收期未披露。", "规模化部署 · F0272"],
      ["数据与系统", "公司称2025年无重大数据安全事件；该表述未独立鉴证，不能写成零风险。", "公司披露 · F0308"],
    ],
    competition: [
      ["对中通", "中通2025件量约为顺丰速运物流的2.3倍，电商件规模与单位效率形成压力；两者收入确认边界不同。", "同行坐标 · 中通正式档案"],
      ["对京东物流", "京东物流披露的仓库数量与运营面积更大，是一体化供应链及仓配能力的直接参照。", "同行坐标 · 京东物流官方披露"],
      ["对DHL Express", "DHL Express展示成熟全球时效网络的利润参照，但币种、地区与分部口径不能硬比。", "同行坐标 · DHL正式档案"],
    ],
    relationships: [
      ["控制权", "王卫通过明德控股控制公司，创始人、实际控制人与经营负责人角色集中。", "2025年报"],
      ["员工激励", "“共同成长”员工持股计划获赠2亿股，对应3.97%权益，用于中长期绑定。", "2025年报"],
      ["国际协同", "嘉里物流把全球货代与供应链能力纳入集团，但协同利润与现金回报尚未完整拆分。", "KLN专题 · F0282—F0311"],
    ],
    scenarios: [
      ["乐观", "票均收入趋稳、航空与枢纽利用率提高、国际利润率持续改善。", "利润增速高于收入，现金覆盖投入与股东回报"],
      ["基准", "业务量维持增长、单位成本继续改善、国际业务保持低利润。", "利润温和增长，资本效率缓慢修复"],
      ["风险", "票均收入继续较快下滑，单位成本改善不足，国际货代周期转弱。", "分部利润与现金流弱化，含租赁净债务上升"],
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
    sources: [
      { label: "顺丰控股2025年年度报告", href: "https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0330/2026033003062.pdf" },
      { label: "顺丰官网：公司介绍与发展历程", href: "https://www.sf-express.com/chn/sc/about" },
      { label: "顺丰30周年官方回顾", href: "https://www.sf-express.com/chn/sc/news/181" },
    ],
  },
  "zto-express": {
    name: "中通快递", englishName: "ZTO Express", code: "LOG-CN-EXP-002", market: "中国 · 电商快递", model: "合作伙伴网络", accent: "zto",
    thesis: "中通仍是国内快递规模龙头，核心中转干线效率和公司现金创造能力成立；但2025年没有继续扩大份额，大客户直服成本吞噬了传统网络降本收益，而合作伙伴经济健康仍不可见。",
    stage: "从规模与基础设施扩张，转入客户结构和利润模型重构阶段",
    whyResearch: "中通把总部中转干线与合作伙伴末端经营分开，是研究加盟制物流网络规模效率、会计边界和伙伴经济透明度的关键样本。",
    strengths: [
      ["件量与密度", "2025年包裹量385.17亿件，全国份额代理值19.36%，仍居已比较同行前列。", "F0096 · CALC0036—0039"],
      ["核心网络降本", "单票干线成本由2021年0.52元降至2025年约0.36元。", "CALC0001—0030"],
      ["公司现金创造", "2025年自由现金流代理值58.68亿元，连续三年为正。", "正式档案 · 资本回报模型"],
    ],
    risks: [
      ["伙伴经济不可见", "合作伙伴利润、现金流、退出率和末端派费披露不足，无法判断全网回报。", "F0117—F0118"],
      ["大客户成本", "企业客户占比升至28.3%，其他营业成本增量吞噬传统干线和中转降本。", "F0083—F0092"],
      ["结构与合规", "VIE合同控制、未办证土地和快递监管要求构成持续结构风险。", "F0017 · F0114—F0116"],
    ],
    identity: [
      ["业务出生", "2002-05-08", "中通快递业务在中国成立；2015年另设开曼上市主体"],
      ["总部", "中国 · 上海", "主要执行办公室位于上海市青浦区华志路1685号"],
      ["创始人", "赖梅松", "创始人、董事长兼首席执行官，至今保持经营与投票控制"],
      ["上市主体", "ZTO Express (Cayman) Inc.", "2015年4月在开曼设立，通过协议安排控制主要中国运营实体"],
      ["控制方式", "双层股权 + VIE", "创始人持有27.5%经济权益、78.7%投票权；境内运营依赖合同控制"],
      ["组织边界", "合作伙伴网络", "总部控制核心中转干线，合作伙伴负责揽收与末端派送"],
    ],
    ownership: [
      { holder: "赖梅松／Zto Lms Holding", stake: "27.5%经济权益", control: "约78.7%投票权；创始人拥有Class B高投票权股份" },
      { holder: "阿里巴巴集团", stake: "9.3%经济权益", control: "约2.7%投票权；2018年由阿里与菜鸟牵头战略入股" },
      { holder: "境内VIE股东", stake: "运营公司100%", control: "赖梅松持境内中通快递34.35%，并经投票权委托安排控制股东权利" },
    ],
    listings: [
      { market: "纽约证券交易所", code: "NYSE: ZTO", date: "2016-10-27", note: "ADS首次公开发行约14亿美元" },
      { market: "香港联合交易所", code: "2057.HK", date: "2020-09-29", note: "先以第二上市进入香港；2023-05-01转为双重主要上市" },
    ],
    timeline: [
      { year: "2002", title: "中通快递成立", detail: "赖梅松创办中通，以网络伙伴模式连接总部中转干线与地方揽派网络。", evidence: "中通投资者关系公司简介" },
      { year: "2015", title: "搭建开曼上市架构", detail: "ZTO Express (Cayman) Inc.于4月8日设立，上市主体与中国运营公司通过VIE协议连接。", evidence: "2025 Form 20-F" },
      { year: "2016", title: "纽约上市", detail: "ADS在纽交所挂牌，发行规模约14亿美元，为核心中转、干线与自动化扩张提供资本。", evidence: "中通IPO公告" },
      { year: "2018", title: "阿里与菜鸟战略入股", detail: "投资者以13.8亿美元取得约10%权益，合作重点包括末端、仓储、跨境与物流数字化。", evidence: "阿里巴巴官方公告" },
      { year: "2020", title: "香港第二上市", detail: "在香港联交所发行Class A普通股并以2057挂牌，形成美国与香港双市场融资平台。", evidence: "中通香港发售公告" },
      { year: "2023", title: "转为双重主要上市", detail: "香港上市地位自5月1日起由第二上市转为主要上市。", evidence: "中通2023年一季报" },
      { year: "2025", title: "客户结构重构", detail: "包裹量385.17亿件，但企业客户收入占比升至28.3%，大客户直服成本改变传统总部单位经济。", evidence: "F0092 · F0096 · F0085" },
    ],
    capitalMoves: [
      { year: "2016", title: "纽交所IPO", detail: "发行7,210万份ADS，发行价19.50美元，基础发行规模约14亿美元。" },
      { year: "2018", title: "阿里／菜鸟战略投资", detail: "投资13.8亿美元取得约10%权益，强化电商生态与智能物流合作。" },
      { year: "2020", title: "香港全球发售", detail: "全球发售合计5,175万股Class A普通股，公开发售价每股218港元。" },
      { year: "2023", title: "双重主要上市", detail: "不新增一套经营实体，但提高香港市场监管与资本市场承接能力。" },
    ],
    strategyStages: [
      { period: "2002—2015", title: "搭建网络伙伴平台", detail: "总部集中投资分拨、干线与技术，伙伴扩展地方揽派覆盖。" },
      { period: "2016—2020", title: "规模与基础设施优先", detail: "借上市融资扩充中转自动化和自有干线，市场份额快速提升。" },
      { period: "2018—2022", title: "电商协同与数字化", detail: "阿里／菜鸟入股后加强电子面单、末端、仓储和智能物流合作。" },
      { period: "2023—2024", title: "密度效率与现金回报", detail: "件量密度和核心网络单票成本改善，资本开支强度下降。" },
      { period: "2025—至今", title: "伙伴收费 → 企业客户直服", detail: "企业客户比重快速上升，总部承担更多取派服务成本，利润结构进入重构期。" },
    ],
    management: [
      { name: "赖梅松", role: "创始人／董事长／CEO", note: "自公司创立起担任CEO，并通过高投票权股份保持控制" },
      { name: "朱晶熙", role: "总裁", note: "负责集团日常经营管理" },
      { name: "颜惠萍", role: "首席财务官", note: "负责财务、资本市场与公司披露" },
      { name: "胡红群", role: "董事／首席运营官", note: "自2017年担任COO，负责核心运营体系" },
      { name: "王吉雷", role: "董事／基础设施管理副总裁", note: "负责分拨、干线等核心基础设施管理" },
      { name: "赖建昌、张建锋", role: "海外运营／公共关系副总裁", note: "分别覆盖海外业务与公共关系职能" },
    ],
    businesses: [
      { name: "网络伙伴服务", role: "传统收入核心", signal: "占快递服务收入比重从2023年91.4%降至2025年71.7%" },
      { name: "企业客户直服", role: "增长与重构变量", signal: "2025年占比28.3%、收入增长111.8%，同时带来显著取派服务成本" },
      { name: "中转与干线网络", role: "效率底座", signal: "干线及中转成本率继续改善，是规模优势可被直接观察的部分" },
      { name: "合作伙伴端", role: "关键边界外经济体", signal: "伙伴利润、现金流、退出率和末端派费披露不足，是档案最大缺口" },
    ],
    networkAssets: [
      ["组织边界", "上市公司负责核心中转、干线与平台能力，合作伙伴经营揽收和末端派送；两端经济不能混为一体。", "F0093 · F0117"],
      ["网络吞吐", "2025年完成385.17亿件包裹，同比增长13.3%，规模密度仍是成本基础。", "F0096"],
      ["资产密度", "物业设备周转代理值继续提高，但只覆盖上市公司合并边界，不含伙伴端资本。", "CALC0001—0030"],
      ["信息缺口", "本轮发布闭包未给出统一口径的网点、车辆与末端资产总量，因此不制作“全网资产规模”排名。", "证据边界"],
    ],
    unitEconomics: [
      ["单票干线成本", "约0.36元，较2021年的0.52元持续下降。", "CALC0001—0030"],
      ["单票中转成本", "2025年约0.26元，传统核心网络仍在降本。", "F0134—F0139 · CALC0051—0053"],
      ["单票营业利润", "由2024年的0.35元降至2025年的0.27元，网络降本未转化为合并利润提升。", "单位经济表"],
      ["客户结构", "企业客户收入占比28.3%、同比增长111.8%，总部承担更多取派服务成本。", "F0085 · F0092"],
    ],
    technology: [
      ["核心平台", "总部集中承担分拨、干线和平台能力建设，技术投入服务于路由、吞吐和伙伴协同。", "公司组织披露"],
      ["成熟度判断", "网络规模与单票成本变化支持系统已进入规模化运营，但本版不把效率改善全部归因于技术。", "研究推断 · 单位经济链"],
      ["尚缺数据", "发布闭包没有形成可比的自动化设备数、研发投入和技术项目收益，因此这些字段明确留白。", "无法确认"],
    ],
    competition: [
      ["规模位置", "2025年全国份额代理值19.36%，仍高于圆通、申通和韵达，但同比约下降0.07个百分点。", "CALC0036—0048"],
      ["价格环境", "行业收入／件与中通合并收入／件口径不同，只能观察方向，不能直接比较价格高低。", "F0140 · CALC0033—0035"],
      ["边界限制", "上市公司利润率不能代表合作伙伴端回报，因此不与顺丰或DHL做简单利润率排名。", "横向比较正式档案"],
    ],
    relationships: [
      ["创始人控制", "赖梅松持有27.5%经济权益、约78.7%投票权，经营权与高投票权集中。", "2025 Form 20-F"],
      ["网络伙伴", "伙伴具有定价和日常经营自主权，可按协议退出，是服务覆盖也是核心关系风险。", "F0117—F0118"],
      ["战略股东", "阿里巴巴持有9.3%经济权益；2018年投资围绕末端、仓储、跨境与数字物流合作。", "2025 Form 20-F · 阿里公告"],
    ],
    scenarios: [
      ["改善", "份额企稳，企业客户收入增量覆盖取派成本，伙伴经营信号稳定。", "利润率与自由现金流同步改善"],
      ["基准", "份额大致稳定，干线与中转继续小幅降本，其他成本维持高位。", "规模地位稳定，利润率低于旧模式"],
      ["承压", "份额继续下降，行业价格走弱，伙伴融资违约、退出或服务问题上升。", "总部降本不足以抵消价格与末端压力"],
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
    sources: [
      { label: "中通2025 Form 20-F", href: "https://www.sec.gov/Archives/edgar/data/1677250/000110465926044613/zto-20251231x20f.htm" },
      { label: "中通投资者关系：公司简介", href: "https://zto.investorroom.com/" },
      { label: "中通2016年IPO公告", href: "https://zto.investorroom.com/2016-10-26-ZTO-Announces-Pricing-of-Initial-Public-Offering" },
      { label: "阿里与菜鸟2018年战略投资公告", href: "https://www.alibabagroup.com/en-US/document-1491482559102582784" },
    ],
  },
  "dhl-group": {
    name: "DHL Group", englishName: "DHL Group", code: "LOG-DE-GLB-001", market: "德国 · 全球综合物流", model: "五个经营分部", accent: "dhl",
    thesis: "DHL的核心优势不是某一条运输线路，而是Express、货代、合同物流、跨境电商和德国邮政包裹五个网络的组合。2025年收入下降而EBIT增长，但Express仍是利润中枢。",
    stage: "从全球网络整合，转入可持续增长与法律结构现代化阶段",
    whyResearch: "DHL把时限快递、货代、合同物流、电商物流和本土邮政包裹纳入同一集团，是观察全球物流组合、周期暴露和资本回报的基准样本。",
    strengths: [
      ["五分部组合", "五个经营分部覆盖不同客户、区域和物流环节，2025年观察到84百万欧元单年净对冲。", "F0059 · CALC0029—0034"],
      ["Express利润中枢", "Express EBIT为31.62亿欧元，外部收入EBIT率代理值约13.28%。", "F0030—F0044"],
      ["回报高于门槛", "公司ROIC 13.9%，高于统一管理用WACC 8.5%约5.4个百分点。", "F0025—F0028 · CALC0026"],
    ],
    risks: [
      ["贸易与关税", "Express TDI日均票量下降9.4%，公司将美国贸易和关税政策变化列为主要原因。", "F0047"],
      ["IT与合规", "全球清关、跟踪和分拨依赖系统，并受超过220个国家和地区监管。", "F0050—F0051 · F0068"],
      ["碳与燃料", "航空、公路网络持续暴露于碳价、燃料与可持续燃料供给。", "F0048—F0049 · F0053"],
    ],
    identity: [
      ["双重起源", "1969 / 1995", "DHL品牌创立于1969年；现集团法律母体Deutsche Post AG形成于1995年邮政改革"],
      ["总部", "德国 · 波恩", "集团总部位于波恩；全球业务由集团中心与五个经营分部共同管理"],
      ["品牌创始人", "Dalsey · Hillblom · Lynn", "三人姓氏首字母组成DHL；现集团本身不存在单一创业者"],
      ["当前法律主体", "Deutsche Post AG", "集团自2023年使用DHL Group名称；母公司拟于2026-09-01登记更名为DHL AG"],
      ["控制方式", "无单一控制股东", "德国国有开发银行KfW为最大股东，但持股不足控制权门槛"],
      ["治理结构", "管理委员会 + 监事会", "德国股份公司双层治理；五分部分别由管理委员会成员负责"],
    ],
    ownership: [
      { holder: "KfW Bankengruppe", stake: "17.727%", control: "最大单一股东；德国联邦政府背景，但不构成单独多数控制" },
      { holder: "公众流通股东", stake: "78.837%", control: "机构与个人投资者广泛持有" },
      { holder: "Deutsche Post AG库存股", stake: "3.436%", control: "公司自持股份；数据截至2026-06-30" },
    ],
    listings: [
      { market: "法兰克福／Xetra", code: "DHL", date: "2000-11-20", note: "受监管市场Prime Standard；ISIN DE0005552004，DAX成分股" },
      { market: "美国场外ADR", code: "DHLGY", date: "Level I ADR", note: "两份ADR对应一股德国普通股，不是美国主要上市" },
    ],
    timeline: [
      { year: "1969", title: "DHL品牌诞生", detail: "Adrian Dalsey、Larry Hillblom与Robert Lynn创立跨境快递公司，品牌名来自三位创始人的姓氏首字母。", evidence: "DHL Group官方历史" },
      { year: "1995", title: "Deutsche Post AG成立", detail: "德国邮政改革把原Deutsche Bundespost的邮政业务改造为股份公司，形成现集团法律母体。", evidence: "DHL Group官方30周年回顾" },
      { year: "1999—2000", title: "国际并购与私有化上市", detail: "收购Danzas与AEI，并于2000年11月在法兰克福上市，国家持股开始逐步下降。", evidence: "DHL Group官方历史" },
      { year: "1998—2002", title: "逐步收购DHL", detail: "Deutsche Post分阶段收购DHL Worldwide Express，2002年成为全资子公司。", evidence: "DHL Group官方历史" },
      { year: "2005", title: "收购Exel", detail: "以大型合同物流与货代资产补齐全球供应链版图，集团由邮政企业彻底转向综合物流。", evidence: "DHL Group上市20周年回顾" },
      { year: "2008—2009", title: "退出银行、整合物流", detail: "逐步出售Postbank，并以Strategy 2015整合Express、货代与Supply Chain客户和流程。", evidence: "2026年重组报告" },
      { year: "2022—2024", title: "专业并购与Strategy 2030", detail: "收购J.F. Hillebrand，随后发布Strategy 2030，把可持续增长聚焦于高潜力市场和行业。", evidence: "DHL Group官方历史与战略页" },
      { year: "2023", title: "集团品牌统一为DHL Group", detail: "集团运营名称由Deutsche Post DHL Group调整为DHL Group，股票简称同步改为DHL；法律主体仍为Deutsche Post AG。", evidence: "DHL Group强制公告" },
      { year: "2026", title: "法律结构现代化", detail: "股东会批准把德国邮政包裹业务下沉至独立子公司，并拟将上市母公司更名DHL AG；计划2026-09-01登记生效。", evidence: "DHL Group公司结构现代化页面" },
    ],
    capitalMoves: [
      { year: "1999", title: "Danzas、AEI与Postbank", detail: "并购建立国际货代能力，同时曾把金融服务纳入集团边界。" },
      { year: "2002", title: "DHL全资化", detail: "把全球时限快递网络纳入德国邮政集团，成为国际化的决定性转折。" },
      { year: "2005", title: "收购Exel", detail: "显著扩大合同物流和全球货代业务；同年多数股份转为私人持有。" },
      { year: "2008—2009", title: "出售Postbank", detail: "从金融多元化退回物流主业，并进入跨分部整合阶段。" },
      { year: "2022—2025", title: "专业能力补强", detail: "收购J.F. Hillebrand及CRYOPDP等资产，聚焦海运特种物流与医药健康供应链。" },
      { year: "2026", title: "德国邮政业务法律下沉", detail: "重组不改变五分部管理口径，但把上市母公司与德国邮政运营实体法律边界分开。" },
    ],
    strategyStages: [
      { period: "1995—2000", title: "国营邮政 → 上市公司", detail: "完成公司化、私有化与资本市场上市。" },
      { period: "1998—2007", title: "收购驱动全球化", detail: "借Danzas、DHL、Exel和Blue Dart形成全球快递、货代与合同物流版图。" },
      { period: "2008—2019", title: "剥离金融、整合物流", detail: "出售Postbank并推进跨分部客户、IT和流程整合。" },
      { period: "2020—2024", title: "疫情高峰与绿色物流", detail: "网络盈利达到高点，同时把脱碳和电商物流纳入核心战略。" },
      { period: "2024—2030", title: "Accelerate Sustainable Growth", detail: "在生命科学、医疗、新能源、地理增长市场和电商等领域做有选择的增长。" },
    ],
    management: [
      { name: "Tobias Meyer", role: "集团首席执行官", note: "2023年起任CEO，合同延长至2031年3月" },
      { name: "Melanie Kreis", role: "首席财务官", note: "任期至2027年5月；Joe Joseph将于2027年6月接任" },
      { name: "John Pearson", role: "Express负责人", note: "负责集团利润中枢DHL Express" },
      { name: "Oscar de Bok", role: "Global Forwarding, Freight负责人", note: "2025年8月起负责全球货代分部" },
      { name: "Hendrik Venter", role: "Supply Chain负责人", note: "2025年8月加入集团管理委员会" },
      { name: "Pablo Ciano／Nikola Hagleitner", role: "eCommerce／德国邮政包裹负责人", note: "分别管理跨境电商物流和德国本土邮政包裹" },
      { name: "Thomas Ogilvie", role: "人力资源负责人", note: "管理委员会成员；集团采用德国双层共同决策治理" },
    ],
    businesses: [
      { name: "Express", role: "利润中枢", signal: "外部收入238.05亿欧元，EBIT率代理值13.28%" },
      { name: "Global Forwarding, Freight", role: "周期敏感业务", signal: "外部收入173.02亿欧元；2025年较低货运费率压低收入与利润" },
      { name: "Supply Chain", role: "合同物流稳定器", signal: "外部收入176.89亿欧元、EBIT 11.61亿欧元" },
      { name: "eCommerce + 德国邮政包裹", role: "区域与产品补充", signal: "2025年两项EBIT合计14.11亿欧元，对冲部分货代承压" },
    ],
    networkAssets: [
      ["全球覆盖", "国际货物运输受超过220个国家和地区的进出口及过境监管约束，覆盖也是合规暴露面。", "F0050 · F0068"],
      ["Express网络", "全球航空与地面网络承载时限件，是集团利润中枢；本版没有统一机队与直营网点总量。", "分部披露 · 证据边界"],
      ["货代网络", "Global Forwarding, Freight采购航空、海运和陆运运力，资产边界不同于自营运输网络。", "2025年报业务描述"],
      ["合同与本土网络", "Supply Chain经营仓储和增值服务合同，德国邮政包裹承担本土邮政与包裹网络。", "F0059 · 2025年报"],
    ],
    unitEconomics: [
      ["集团EBIT率", "2025年7.37%，较2024年6.99%回升，但仍低于疫情高点。", "CALC0001—0007"],
      ["Express利润率", "按外部收入计算约13.28%，为五分部中最高的利润率代理值。", "CALC0019—0023"],
      ["分部净对冲", "Supply Chain、eCommerce和德国邮政包裹增量扣除货代下降后为84百万欧元，仅解释2025单年。", "CALC0029—0034"],
      ["现金转化", "自由现金流22.95亿欧元；剔除并购处置为32亿欧元，两种口径不可混用。", "F0022 · F0029"],
    ],
    technology: [
      ["系统依赖", "国际运输、清关、跟踪和分拨高度依赖IT连续性，公司把信息安全列为中等重要性潜在风险。", "规模化部署 · F0051"],
      ["跨分部协同", "集团历史上持续整合客户、IT和流程，但本轮只验证2025年财务对冲，不把它外推为长期技术协同。", "研究边界"],
      ["尚缺数据", "本版没有建立可比的自动化率、研发投入和技术收益指标，后续需按分部补录。", "无法确认"],
    ],
    competition: [
      ["对UPS", "UPS 2025经营利润率8.9%，高于DHL集团7.37%；业务集中度和币种不同，只能方向比较。", "UPS 10-K · DHL正式档案"],
      ["对FedEx", "FedEx 2026财年GAAP经营利润率约5.77%，低于DHL集团；财年截至时间不同。", "FedEx官方全年业绩"],
      ["真正可比单元", "集团总利润率不能证明网络效率高低，仍需拆到国际快递、国内包裹、合同物流和货代。", "竞争位置结论"],
    ],
    relationships: [
      ["股东结构", "KfW持股17.727%为最大单一股东，公众流通股东广泛持有，不存在单一多数控制。", "DHL股东结构页"],
      ["双层治理", "管理委员会负责经营、监事会监督；五个分部分别由管理委员会成员负责。", "DHL管理委员会"],
      ["外部运力与监管", "货代依赖外部运力供应商，跨境业务同时面对海关、制裁与贸易监管关系。", "2025年报风险披露"],
    ],
    scenarios: [
      ["修复", "Express TDI恢复增长、货代利润率企稳、ROIC维持13%以上。", "全球网络重新获得量价协同"],
      ["基准", "Express保持利润核心，其他分部继续局部对冲，现金流温和恢复。", "集团回报维持高于管理门槛"],
      ["承压", "贸易与关税冲击持续、货代周期走弱、IT或碳成本上升。", "利润和自由现金流承压，组合对冲不足"],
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
    sources: [
      { label: "DHL Group官方历史", href: "https://group.dhl.com/en/about-us/the-group/history.html" },
      { label: "DHL Group股票与上市资料", href: "https://group.dhl.com/en/investors/shares/share-performance.html" },
      { label: "DHL Group股东结构（2026-06-30）", href: "https://group.dhl.com/en/investors/shares/shareholder-structure.html" },
      { label: "DHL Group管理委员会", href: "https://group.dhl.com/en/about-us/management/board-of-management.html" },
      { label: "2026年公司结构现代化说明", href: "https://group.dhl.com/en/about-us/the-group/strategy/modernization-corporate-structure.html" },
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(profiles).map((slug) => ({ slug }));
}

export function getCompanyMetadata(slug: string): Metadata {
  const profile = profiles[slug];
  const quickProfile = quickProfiles[slug];
  if (!profile && !quickProfile) return {};
  if (quickProfile) {
    const title = `${quickProfile.name}商业档案｜Logistics Dossier`;
    const description = quickProfile.thesis;
    return { title, description, openGraph: { title, description, type: "article", images: [] }, twitter: { card: "summary", title, description, images: [] } };
  }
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
        <Link className="brand" href="/" aria-label="返回全球物流公司档案索引"><span className="brand-mark">LD</span><span><strong>LOGISTICS DOSSIER</strong><small>COMPANY PROFILE ARCHIVE</small></span></Link>
        <div className="profile-nav-actions"><Link href={`/en/companies/${slug}`}>EN · Summary</Link><Link className="back-link" href="/">← 返回公司索引</Link></div>
      </header>

      <section className="profile-hero">
        <div className="profile-breadcrumb">档案索引 / {profile.code} / 中文完整档案</div>
        <div className="profile-title-row">
          <div><p>{profile.market}</p><h1>{profile.name}</h1><span>{profile.englishName} · {profile.model}</span></div>
          <div className="profile-seal">公司档案<br /><b>已复核</b></div>
        </div>
        <p className="profile-thesis">{profile.thesis}</p>
        <nav className="profile-jumps" aria-label="档案章节导航">
          <a href="#brief">公司速览</a><a href="#identity">公司与控制</a><a href="#business">业务与网络</a><a href="#operations">运营表现</a><a href="#finance">财务概览</a><a href="#competition">行业位置</a><a href="#risks">后续观察</a>
        </nav>
      </section>

      <section className="profile-section reading-section profile-brief" id="brief" aria-labelledby="brief-title">
        <div className="profile-section-title"><span>01 / COMPANY AT A GLANCE</span><h2 id="brief-title">公司速览与理解要点</h2></div>
        <div className="reading-lede"><p><b>当前阶段</b>{profile.stage}。</p><p><b>理解这家公司的关键</b>{profile.whyResearch}</p></div>
        <div className="key-figure-strip">{profile.metrics.slice(0, 5).map(([label, value, note]) => <div key={label}><span>{label}</span><strong>{value}</strong><small>{note}</small></div>)}</div>
        <div className="verdict-grid">
          <div><h3>三项核心优势</h3>{profile.strengths.map(([title, detail, evidence]) => <article key={title}><strong>{title}</strong><p>{detail}</p><small>证据：{evidence}</small></article>)}</div>
          <div><h3>三项主要风险</h3>{profile.risks.map(([title, detail, evidence]) => <article key={title}><strong>{title}</strong><p>{detail}</p><small>证据：{evidence}</small></article>)}</div>
        </div>
        <div className="research-questions"><h3>四个问题，帮助读懂这家公司</h3>{profile.questions.map((item, index) => <article key={item.question}><span>Q{String(index + 1).padStart(2, "0")}</span><div><h4>{item.question}</h4><p>{item.answer}</p><small>依据：{item.evidence}</small></div></article>)}</div>
      </section>

      <section className="profile-section reading-section profile-identity" id="identity" aria-labelledby="identity-title">
        <div className="profile-section-title"><span>02 / ORIGIN & CONTROL</span><h2 id="identity-title">公司身份与发展轨迹</h2></div>
        <div className="chapter-intro"><strong>先回答它是谁，再回答它如何成为今天的公司。</strong><p>业务品牌、上市法律主体和控制权经常不是同一条历史线。本章把三者拆开，并只保留真正改变组织和业务边界的转折点。</p></div>
        <div className="identity-ledger">{profile.identity.map(([label, value, note]) => <article key={label}><span>{label}</span><strong>{value}</strong><p>{note}</p></article>)}</div>
        <div className="text-panels">
          <div><h3>股权结构与实际控制人</h3>{profile.ownership.map((item) => <article key={item.holder}><strong>{item.holder}</strong><b>{item.stake}</b><p>{item.control}</p></article>)}</div>
          <div><h3>上市地点与股票代码</h3>{profile.listings.map((item) => <article key={item.code}><strong>{item.market}</strong><b>{item.code}</b><p><time>{item.date}</time>{item.note}</p></article>)}</div>
        </div>
        <div className="editorial-subhead"><span>02.1 / GOVERNANCE</span><h3>组织、管理层与关键关系</h3></div>
        <div className="management-list">{profile.management.map((item) => <article key={item.name}><div><span>{item.role}</span><h4>{item.name}</h4></div><p>{item.note}</p></article>)}</div>
        <div className="inline-notes relationship-notes">{profile.relationships.map(([title, detail, evidence]) => <article key={title}><strong>{title}</strong><p>{detail}</p><small>证据：{evidence}</small></article>)}</div>
        <p className="as-of-note governance-note">管理层与股权结构属于时点信息，更新至 2026-08-21；任职口径以公司最新年报或官网为准。</p>
        <CompanyEventTimeline slug={slug} companyName={profile.name} />
      </section>

      <section className="profile-section reading-section" id="business" aria-labelledby="business-title">
        <div className="profile-section-title"><span>03 / BUSINESS & NETWORK</span><h2 id="business-title">业务与网络</h2></div>
        <div className="chapter-intro"><strong>业务列表不是答案，网络如何承接产品和货量才是。</strong><p>先拆分收入和利润来源，再观察航空、干线、中转、仓储与末端分别由谁控制，以及网络覆盖能否形成稳定的服务差异。</p></div>
        <div className="editorial-subhead"><span>03.1 / BUSINESS PORTFOLIO</span><h3>业务版图与收入结构</h3></div>
        <div className="business-table" role="table" aria-label={`${profile.name}业务组合`}>
          <div className="business-head" role="row"><span>业务</span><span>组合角色</span><span>2025经济信号</span></div>
          {profile.businesses.map((item) => <div className="business-row" role="row" key={item.name}><strong>{item.name}</strong><span>{item.role}</span><p>{item.signal}</p></div>)}
        </div>
        <div className="editorial-subhead"><span>03.2 / NETWORK & ASSETS</span><h3>物流网络与核心资产</h3></div>
        <p className="section-argument wide">资产多不等于网络强。这里同时看覆盖、控制边界、利用率以及当前仍无法确认的数据。</p>
        <div className="research-note-list full-width-notes">{profile.networkAssets.map(([title, detail, evidence]) => <article key={title}><h4>{title}</h4><p>{detail}</p><small>证据：{evidence}</small></article>)}</div>
        <CoreBusinessFlow slug={slug} companyName={profile.name} />
      </section>

      <section className="profile-section reading-section profile-operations" id="operations" aria-labelledby="operations-title">
        <div className="profile-section-title"><span>04 / OPERATING PERFORMANCE</span><h2 id="operations-title">运营表现与效率来源</h2></div>
        <div className="chapter-intro"><strong>规模必须落到单价、单位成本和网络利用率，才有经营意义。</strong><p>把件量、收入、成本、利润和投入放在同一条链上，并把技术部署转化为可验证的效率信号，而不是泛泛讨论数字化。</p></div>
        <div className="research-columns operations-columns">
          <div><div className="editorial-subhead compact"><span>04.1 / UNIT ECONOMICS</span><h3>关键运营指标</h3></div><div className="research-note-list">{profile.unitEconomics.map(([title, detail, evidence]) => <article key={title}><h4>{title}</h4><p>{detail}</p><small>证据：{evidence}</small></article>)}</div></div>
          <div><div className="editorial-subhead compact"><span>04.2 / TECHNOLOGY</span><h3>技术与供应链能力</h3></div><div className="research-note-list">{profile.technology.map(([title, detail, evidence]) => <article key={title}><h4>{title}</h4><p>{detail}</p><small>{evidence}</small></article>)}</div></div>
        </div>
      </section>

      <section className="profile-section reading-section profile-financials" id="finance" aria-labelledby="finance-title">
        <div className="profile-section-title"><span>05 / FINANCIAL OVERVIEW</span><h2 id="finance-title">财务概览与重要资本动作</h2></div>
        <div className="chapter-intro"><strong>增长只有转化为现金和资本回报，才构成经营质量。</strong><p>至少观察五年趋势，并区分公司法定指标、研究代理值和无法拆分的资本回报；并购、融资和分拆则用来解释资本如何改变业务边界。</p></div>
        <div className="table-scroll"><table className="five-year-table"><thead><tr><th>指标</th>{["2021", "2022", "2023", "2024", "2025"].map((year) => <th key={year}>{year}</th>)}</tr></thead><tbody>
          {profile.fiveYear.map(([label, ...values]) => <tr key={label}><th>{label}</th>{values.map((value, index) => <td key={`${label}-${index}`}>{value}</td>)}</tr>)}
        </tbody></table></div>
        <p className="table-note">数字按档案统一展示单位整理；研究计算与代理值不等同于公司法定披露指标，具体口径见下方证据边界。</p>
        <div className="key-figure-strip secondary">{profile.metrics.map(([label, value, note]) => <div key={label}><span>{label}</span><strong>{value}</strong><small>{note}</small></div>)}</div>
        <div className="capital-history"><div><h3>关键融资、并购与分拆</h3>{profile.capitalMoves.map((item) => <article key={`${item.year}-${item.title}`}><time>{item.year}</time><div><strong>{item.title}</strong><p>{item.detail}</p></div></article>)}</div><div><h3>历年战略转型</h3>{profile.strategyStages.map((item) => <article key={item.period}><time>{item.period}</time><div><strong>{item.title}</strong><p>{item.detail}</p></div></article>)}</div></div>
      </section>

      <section className="profile-section reading-section profile-competition" id="competition" aria-labelledby="competition-title">
        <div className="profile-section-title"><span>06 / INDUSTRY POSITION</span><h2 id="competition-title">行业位置与差异化能力</h2></div>
        <div className="chapter-intro"><strong>竞争分析不是列同行，而是寻找差异能够持续的原因。</strong><p>只在可比口径上讨论规模、服务、效率和资本差异，并明确哪些指标不能跨越公司、伙伴或分部边界直接排名。</p></div>
        <div className="comparison-notes">{profile.competition.map(([title, detail, evidence]) => <article key={title}><h4>{title}</h4><p>{detail}</p><small>{evidence}</small></article>)}</div>
      </section>

      <section className="profile-section reading-section profile-watch" id="risks" aria-labelledby="risks-title">
        <div className="profile-section-title"><span>07 / RISKS & WHAT TO WATCH</span><h2 id="risks-title">风险与后续观察</h2></div>
        <div className="chapter-intro"><strong>真正有用的风险不是免责声明，而是可以持续验证的触发条件。</strong><p>本章把监管、经营和资本风险压缩成三种情景，并列出未来 12—36 个月最值得跟踪的信号。</p></div>
        <div className="scenario-grid">{profile.scenarios.map(([title, trigger, result]) => <article key={title}><span>{title}</span><p>{trigger}</p><strong>{result}</strong></article>)}</div>
        <div className="editorial-subhead"><span>未来 12—36 个月</span><h3>最值得跟踪的信号</h3></div>
        <ol className="watch-list">{profile.watchlist.map((item, index) => <li key={item}><b>{String(index + 1).padStart(2, "0")}</b>{item}</li>)}</ol>
      </section>

      <section className="profile-boundary" id="appendix" aria-labelledby="appendix-title">
        <span>APPENDIX / 数据、来源与更新记录</span><h2 id="appendix-title">数据附录与证据边界</h2><p>{profile.boundary}</p>
        <div className="appendix-facts"><div><span>档案编号</span><strong>{profile.code}</strong></div><div><span>版本日期</span><strong>2026-08-24</strong></div><div><span>发布状态</span><strong>完整公司档案</strong></div><div><span>资料范围</span><strong>{profile.closure}</strong></div></div>
        <div className="source-links"><strong>原始来源入口</strong>{profile.sources.map((source) => <a href={source.href} target="_blank" rel="noreferrer" key={source.href}>{source.label} ↗</a>)}</div>
        <footer><i />已核实事实与公司自述分开；没有足够证据的字段明确保留为信息缺口</footer>
      </section>

      <footer className="profile-footer"><Link href="/">查看其他公司</Link><Link href={`/en/companies/${slug}`}>Read English summary →</Link></footer>
    </main>
  );
}

export default async function CompanyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const quickProfile = quickProfiles[slug];
  if (quickProfile) return <QuickCompanyProfile profile={quickProfile} slug={slug} />;
  return <CompanyProfile slug={slug} />;
}
