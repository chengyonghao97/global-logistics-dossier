export type FlowVisual = {
  eyebrow: string;
  title: string;
  description: string;
  lanes: Array<{
    label: string;
    nodes: Array<{ title: string; detail: string }>;
  }>;
  takeaway: string;
};

export const flowVisuals: Record<string, FlowVisual> = {
  "sf-holding": {
    eyebrow: "直营时效网络",
    title: "一票顺丰件，如何穿过陆空网络",
    description: "顺丰的差异不在某一个节点，而在直营网点、分拨、航空与末端派送由同一套调度体系衔接。",
    lanes: [{ label: "货物流", nodes: [{ title: "直营网点揽收", detail: "统一服务标准与截单时间" }, { title: "区域中转场", detail: "自动分拣并匹配时效产品" }, { title: "陆运 / 航空干线", detail: "高时效件优先进入航空网络" }, { title: "目的地中转", detail: "拆分到城市与末端路由" }, { title: "直营网点派送", detail: "完成签收与逆向服务" }] }],
    takeaway: "核心控制点：顺丰同时控制客户接口、核心干线和末端履约。",
  },
  "zto-express": {
    eyebrow: "伙伴制快递网络",
    title: "总部网络与加盟伙伴如何共同完成一票件",
    description: "中通把资产较重的中转与干线集中在总部，把本地揽派交给网络伙伴，效率与服务因此跨越两种经营边界。",
    lanes: [{ label: "伙伴端", nodes: [{ title: "加盟网点揽收", detail: "承接商家与消费者" }, { title: "始发集包", detail: "汇入总部网络" }] }, { label: "总部端", nodes: [{ title: "自动化分拨", detail: "按目的地拆分包裹" }, { title: "干线运输", detail: "车辆与路由形成规模经济" }, { title: "目的地分拨", detail: "交还本地伙伴" }] }, { label: "伙伴端", nodes: [{ title: "末端派送", detail: "派费与服务质量落在网点" }, { title: "签收 / 售后", detail: "异常件由两端协同处理" }] }],
    takeaway: "核心控制点：总部控制中转、干线和数字系统，但全网体验仍依赖伙伴经营健康。",
  },
  "dhl-group": {
    eyebrow: "五分部协同网络",
    title: "货物如何进入 DHL Group 的不同网络",
    description: "DHL Group 不是一条统一运输链，而是按货物时效、批量和供应链复杂度，把需求分配给不同分部。",
    lanes: [{ label: "客户入口", nodes: [{ title: "文件 / 小包", detail: "强调跨境确定性" }, { title: "批量货物", detail: "需要空海运组织" }, { title: "企业供应链", detail: "需要仓储与长期运营" }] }, { label: "网络选择", nodes: [{ title: "Express", detail: "国际限时快递" }, { title: "Global Forwarding", detail: "空运、海运与报关" }, { title: "Supply Chain", detail: "合同物流与仓配" }] }, { label: "共同交付", nodes: [{ title: "枢纽与关务", detail: "跨境节点连接" }, { title: "目的地配送", detail: "本地网络完成交付" }] }],
    takeaway: "核心控制点：全球覆盖来自多张网络组合，分部之间的客户协同不等于资产完全共用。",
  },
  "jd-logistics": {
    eyebrow: "仓配一体",
    title: "订单从库存到消费者的履约闭环",
    description: "京东物流先把商品放到接近需求的仓，再以订单预测、仓内作业和配送网络压缩履约时间。",
    lanes: [{ label: "库存流", nodes: [{ title: "供应商入仓", detail: "商品进入区域仓网" }, { title: "预测与分仓", detail: "按需求前置库存" }, { title: "拣选与打包", detail: "自动化设备辅助出库" }, { title: "干支线转运", detail: "运往配送站" }, { title: "末端交付", detail: "配送员完成履约与退换" }] }],
    takeaway: "核心控制点：仓库不是终点，库存布局与配送承诺共同决定体验和成本。",
  },
  cainiao: {
    eyebrow: "电商物流编排",
    title: "菜鸟如何把多家承运商组织成一条链",
    description: "菜鸟更多扮演网络组织者：用订单数据、电子面单和控制塔连接商家、承运商与关键跨境节点。",
    lanes: [{ label: "信息流", nodes: [{ title: "电商订单", detail: "生成面单与服务承诺" }, { title: "智能路由", detail: "选择仓、干线与承运商" }, { title: "全程追踪", detail: "异常预警与时效管理" }] }, { label: "货物流", nodes: [{ title: "商家 / 仓库", detail: "集货与出库" }, { title: "合作承运", detail: "国内揽收或跨境干线" }, { title: "海外仓 / 枢纽", detail: "关键节点增强控制" }, { title: "末端伙伴", detail: "完成目的国交付" }] }],
    takeaway: "核心控制点：菜鸟控制信息和部分关键节点，但大量实际运输由生态伙伴完成。",
  },
  "jt-express": {
    eyebrow: "跨市场复制",
    title: "极兔如何在新市场铺开快递网络",
    description: "极兔的典型路径是先接入电商货量，再快速建立转运骨干与末端覆盖，用密度摊薄新市场成本。",
    lanes: [{ label: "网络扩张", nodes: [{ title: "平台与商家导流", detail: "获得初始包裹量" }, { title: "直营网格搭建", detail: "建立区域转运中心" }, { title: "末端覆盖扩张", detail: "直营网点与合作网络并用" }, { title: "密度提升", detail: "提高车辆与场地利用率" }, { title: "服务与盈利修复", detail: "从份额转向单票经济" }] }],
    takeaway: "核心控制点：新市场能否快速形成稳定货量密度，决定前期投入多久转为盈利。",
  },
  "yto-express": {
    eyebrow: "加盟快递加航空",
    title: "圆通如何连接加盟网点、转运中心与航空能力",
    description: "圆通以加盟揽派网络承接电商件，总部提供核心转运、干线和数字系统，并用航空能力覆盖高时效与跨境场景。",
    lanes: [{ label: "国内件", nodes: [{ title: "加盟揽收", detail: "本地网点组织货源" }, { title: "总部转运", detail: "自动化分拣集散" }, { title: "公路干线", detail: "承担大部分国内运输" }, { title: "目的地加盟网点", detail: "完成末端派送" }] }, { label: "时效 / 跨境", nodes: [{ title: "航空集货", detail: "筛选适航货物" }, { title: "自有与合作运力", detail: "连接国内外节点" }, { title: "清关与末端", detail: "合作网络交付" }] }],
    takeaway: "核心控制点：航空增强时效产品，但基础件量与末端体验仍依赖加盟网络。",
  },
  "full-truck-alliance": {
    eyebrow: "双边货运平台",
    title: "货主与司机怎样在满帮完成一次撮合",
    description: "满帮不直接拥有大部分卡车，而是降低货主找车、司机找货和交易履约的信息成本。",
    lanes: [{ label: "货主", nodes: [{ title: "发布货源", detail: "路线、车型、时间与报价" }, { title: "选择司机", detail: "查看信用与历史记录" }] }, { label: "平台", nodes: [{ title: "供需匹配", detail: "算法推荐合适运力" }, { title: "交易服务", detail: "担保、保险、支付与风控" }, { title: "履约追踪", detail: "定位、异常与评价" }] }, { label: "司机", nodes: [{ title: "发现货源", detail: "减少空驶与等待" }, { title: "承运交付", detail: "确认装卸与回单" }] }],
    takeaway: "核心控制点：平台控制信息与交易规则，车辆、燃油和实际运输成本主要由司机承担。",
  },
  "ane-logistics": {
    eyebrow: "零担快运网络",
    title: "多票零担货物如何拼成一辆干线车",
    description: "安能把不同货主、不同目的地的零散大件集中分拨，通过拼车提高干线装载率，再拆分到目的地网点。",
    lanes: [{ label: "集货", nodes: [{ title: "直营网点 / 伙伴收货", detail: "收集不足整车的货物" }, { title: "始发分拨", detail: "称重、分区与集拼" }] }, { label: "干线", nodes: [{ title: "同向拼载", detail: "把多票货装入同一车辆" }, { title: "枢纽转运", detail: "跨区域路由与再分拨" }] }, { label: "交付", nodes: [{ title: "目的地分拨", detail: "拆成末端配送批次" }, { title: "网点派送", detail: "大件交付与签收" }] }],
    takeaway: "核心控制点：货量密度、装载率和转运次数共同决定每吨成本与货损时效。",
  },
  ups: {
    eyebrow: "陆空枢纽网络",
    title: "UPS 如何用枢纽把全球包裹压缩到承诺时限",
    description: "UPS 通过本地揽派、区域地面枢纽和全球航空枢纽分层组织包裹，让不同服务等级共享基础网络。",
    lanes: [{ label: "地面网络", nodes: [{ title: "司机揽收", detail: "住宅与商业客户" }, { title: "区域分拣", detail: "按目的地和时限归类" }, { title: "目的地中心", detail: "拆解到配送路线" }, { title: "末端派送", detail: "同一车辆网络交付" }] }, { label: "航空主干", nodes: [{ title: "航空入口", detail: "限时与长距离包裹" }, { title: "Worldport 等枢纽", detail: "夜间集中转运" }, { title: "支线航班", detail: "回到目的地区域" }] }],
    takeaway: "核心控制点：陆空网络共享带来密度优势，夜间枢纽窗口和飞机利用率决定时效与成本。",
  },
  fedex: {
    eyebrow: "一体化快递网络",
    title: "One FedEx 如何合并原先分开的包裹网络",
    description: "FedEx 正把 Express 与 Ground 的取派和设施逐步协同，在保持时效产品差异的同时减少重复路线。",
    lanes: [{ label: "客户入口", nodes: [{ title: "统一取件", detail: "同一地区整合部分路线" }, { title: "服务分流", detail: "按时限、距离与包裹属性" }] }, { label: "网络主干", nodes: [{ title: "航空枢纽", detail: "国际与限时快递" }, { title: "地面枢纽", detail: "住宅、电商与经济型包裹" }] }, { label: "共同末端", nodes: [{ title: "目的地站点", detail: "重新合并配送资源" }, { title: "最终交付", detail: "追踪、签收与退件" }] }],
    takeaway: "核心控制点：整合价值来自减少重复设施和路线，但迁移过程必须守住服务稳定性。",
  },
  maersk: {
    eyebrow: "海运到陆侧",
    title: "一个集装箱如何穿过 Maersk 的端到端网络",
    description: "Maersk 试图把订舱、海运、码头和陆侧配送接成一条链，减少客户在多个供应商之间交接。",
    lanes: [{ label: "起运地", nodes: [{ title: "工厂装箱", detail: "集货、报关与内陆运输" }, { title: "出口码头", detail: "堆场、装船与计划衔接" }] }, { label: "海上", nodes: [{ title: "Gemini 干线", detail: "主航线强调班期可靠性" }, { title: "中转枢纽", detail: "支线连接更多港口" }] }, { label: "目的地", nodes: [{ title: "进口码头", detail: "卸船、清关与提箱" }, { title: "仓储 / 配送", detail: "陆侧物流送到客户" }] }],
    takeaway: "核心控制点：海运和码头构成骨干，端到端价值取决于陆侧服务能否稳定衔接。",
  },
  "kuehne-nagel": {
    eyebrow: "轻资产货代",
    title: "Kuehne+Nagel 如何组织一票国际货运",
    description: "货代不必拥有飞机或船舶，它通过采购运力、整合货量、报关和可视化服务替客户管理复杂运输。",
    lanes: [{ label: "客户", nodes: [{ title: "提出运输需求", detail: "时效、成本、温控与合规" }, { title: "接受综合方案", detail: "路线与服务组合" }] }, { label: "货代", nodes: [{ title: "拼货与订舱", detail: "集中采购承运人舱位" }, { title: "文件与报关", detail: "处理跨境合规" }, { title: "控制塔", detail: "追踪并处理异常" }] }, { label: "承运网络", nodes: [{ title: "航空 / 海运公司", detail: "实际承担主干运输" }, { title: "本地运输伙伴", detail: "完成两端接驳" }] }],
    takeaway: "核心控制点：壁垒来自货量采购、行业知识和客户流程，而不是大规模自有运力。",
  },
  dsv: {
    eyebrow: "全球货代整合",
    title: "DSV 如何把收购网络接入同一运营平台",
    description: "DSV 的业务流程既是货物流，也是组织整合流：客户与货量被迁移到统一系统、采购和分支网络。",
    lanes: [{ label: "客户履约", nodes: [{ title: "运输询价", detail: "空海、陆运或合同物流" }, { title: "统一报价与订舱", detail: "集中采购运力" }, { title: "跨境执行", detail: "承运人、报关与追踪" }, { title: "交付结算", detail: "以净收入观察服务价值" }] }, { label: "整合后台", nodes: [{ title: "系统迁移", detail: "客户与订单进入统一平台" }, { title: "网络合并", detail: "减少重复办公室与采购" }, { title: "协同兑现", detail: "观察留客、成本与现金" }] }],
    takeaway: "核心控制点：规模来自持续并购，真正的价值要在客户留存和后台协同中兑现。",
  },
  "gxo-logistics": {
    eyebrow: "合同物流",
    title: "GXO 如何在客户仓库内完成订单履约",
    description: "GXO 把人员、自动化设备和仓库管理系统嵌入客户供应链，以多年合同运营仓储与配送节点。",
    lanes: [{ label: "入库", nodes: [{ title: "供应商到货", detail: "预约、验收与质检" }, { title: "上架存储", detail: "系统分配库位" }] }, { label: "仓内", nodes: [{ title: "订单下达", detail: "连接客户系统" }, { title: "拣选与增值服务", detail: "自动化、包装与组装" }, { title: "复核出库", detail: "按渠道分拨" }] }, { label: "交付", nodes: [{ title: "承运商交接", detail: "GXO 通常不承担主干运输" }, { title: "退货处理", detail: "检测、翻新与重新入库" }] }],
    takeaway: "核心控制点：长期合同绑定流程，利润取决于劳动力效率、自动化爬坡和合同定价。",
  },
  "dp-world": {
    eyebrow: "集装箱过港",
    title: "一个集装箱如何穿过 DP World 码头",
    description: "港口价值来自把海船、岸桥、堆场、海关与公铁水接驳压缩在有限时间和空间内。",
    lanes: [{ label: "海侧", nodes: [{ title: "船舶靠泊计划", detail: "协调泊位、潮汐与装卸顺序" }, { title: "岸桥装卸", detail: "集装箱在船岸间转移" }] }, { label: "码头", nodes: [{ title: "堆场暂存", detail: "按船期与去向分区" }, { title: "海关 / 查验", detail: "完成监管放行" }, { title: "闸口调度", detail: "预约车辆并核验箱货" }] }, { label: "陆侧", nodes: [{ title: "公路 / 铁路 / 驳船", detail: "离港进入内陆网络" }, { title: "仓储与配送", detail: "延伸到客户供应链" }] }],
    takeaway: "核心控制点：泊位、岸桥和堆场效率决定吞吐，陆侧连接决定港口能否延伸为综合物流节点。",
  },
  "ch-robinson": {
    eyebrow: "数字货运经纪",
    title: "C.H. Robinson 如何在货主与承运人之间组织运输",
    description: "公司以庞大承运人池为货主采购运力，收入更应看向客户收费与承运采购成本之间的净收入。",
    lanes: [{ label: "货主", nodes: [{ title: "提交货运需求", detail: "线路、车型、时限与服务" }, { title: "获得报价", detail: "合同或现货价格" }] }, { label: "经纪平台", nodes: [{ title: "匹配承运人", detail: "从运力池筛选合适车辆" }, { title: "定价与风控", detail: "管理运价差、信用和责任" }, { title: "追踪与异常", detail: "协调提货、在途与交付" }] }, { label: "承运人", nodes: [{ title: "接受载荷", detail: "车辆通常不归经纪人所有" }, { title: "运输与回单", detail: "完成交付后结算" }] }],
    takeaway: "核心控制点：经纪人的价值在网络密度和执行能力，货运总额不能直接等同服务收入。",
  },
  lineage: {
    eyebrow: "温控仓储",
    title: "食品如何在 Lineage 冷链仓中保持温度与周转",
    description: "冷库同时管理温度、托盘位和批次流转；仓位利用率、能耗与吞吐共同决定服务质量和经济性。",
    lanes: [{ label: "入库", nodes: [{ title: "预约与预冷", detail: "核对产品温区和到货计划" }, { title: "温度 / 品质检查", detail: "记录批次并处理异常" }, { title: "冷冻或冷藏上架", detail: "分配托盘位与温区" }] }, { label: "仓储", nodes: [{ title: "持续温控", detail: "制冷、电力与库存监测" }, { title: "库存轮转", detail: "按保质期与订单管理" }] }, { label: "出库", nodes: [{ title: "拣选与集货", detail: "维持冷链完整性" }, { title: "温控运输交接", detail: "送往零售、餐饮或加工客户" }] }],
    takeaway: "核心控制点：冷库不是静态地产，温度稳定、仓位密度和进出库吞吐必须同时优化。",
  },
};
