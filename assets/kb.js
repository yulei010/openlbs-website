/* OpenLBS auto-service knowledge base. Update this file when new questions appear. */
window.OPENLBS_KB = {
  quick: [
    { id: "protocol", label: "支持哪些协议？" },
    { id: "deploy", label: "能私有化部署吗？" },
    { id: "monitor", label: "实时监控/视频" },
    { id: "ptt", label: "对讲怎么接入？" },
    { id: "boundaries", label: "单北斗/FOTA支持吗" },
    { id: "tender", label: "招标/采购需求" },
    { id: "price", label: "价格/合作" },
    { id: "demo", label: "看演示平台" },
    { id: "contact", label: "留联系方式" }
  ],
  topics: [
    {
      id: "contact",
      patterns: ["人工", "联系方式", "联系电话", "电话", "邮箱", "微信号", "加微信", "微信联系", "客服", "转商务", "联系你们", "怎么联系"],
      action: "form",
      answer: "可以直接联系：<a href='tel:4001515400'>400-1515-400</a>，或发邮件到 <a href='mailto:yulei010@163.com'>yulei010@163.com</a>。也可以留下称呼和联系方式，我记录后转给商务；复杂问题会转人工确认，不会替我们承诺价格或交付范围。"
    },
    {
      id: "demo",
      patterns: ["演示", "demo", "体验", "试用"],
      answer: "演示平台：<a href='https://voice.zwlbs.com:8433/' target='_blank' rel='noopener noreferrer'>voice.zwlbs.com:8433 ↗</a>。角色演示账号在官网“在线体验”区；演示环境请勿录入真实设备、车辆轨迹或个人敏感数据。"
    },
    {
      id: "tender",
      patterns: ["招标", "投标", "标书", "采购需求", "采购公告", "项目需求", "rfp"],
      answer: "官网有公开采购需求观察，可先看各行业的招标要求：<a href='/insights/index.html'>采购需求观察</a>。如果你正在做项目或投标，请把采购需求、终端型号/协议、地图与部署要求发给商务，我们会先核对哪些是底座能直接承接、哪些需要终端/软件/集成伙伴，再给结论。"
    },
    {
      id: "price",
      patterns: ["价格", "多少钱", "费用", "报价", "收费", "预算", "贵不贵"],
      answer: "价格会按部署方式、终端规模、功能模块和合作模式评估，官网不公开固定报价。我们支持私有化部署、源码授权、OEM 合作、项目定制开发、软硬件一体化；具体范围和条款以项目评估和协议为准。留个联系方式，让商务按你的场景确认。"
    },
    {
      id: "modes",
      patterns: ["源码", "oem", "合作", "代理", "渠道", "贴牌", "授权"],
      answer: "支持五种合作模式：私有化部署、源码授权、OEM 合作、项目定制开发、软硬件一体化。授权范围、项目数量、再分发和支持边界等以项目评估和协议为准。"
    },
    {
      id: "boundaries",
      patterns: ["单北斗", "单模", "fota", "断油", "微信小程序", "小程序", "百度地图", "天地图", "腾讯地图", "api", "接口文档", "国产化", "webrtc", "热备", "主动安全", "审批", "派车", "多地图", "无缝接入"],
      answer: "这些能力不能仅凭产品名确认：部分取决于终端/协议、地图授权、产品版本或第三方伙伴。官网未公开承诺的项（例如单北斗、FOTA、微信小程序、百度/天地图/腾讯地图、主动安全、国产化、标准 API、电话调度/WebRTC 等）需要按项目逐项核实。请把采购需求或终端清单留下，商务会确认后再给准确答复。"
    },
    {
      id: "deploy",
      patterns: ["私有化", "部署", "内网", "本地", "机房", "自建", "离线"],
      answer: "支持。OpenLBS 可以部署到客户自有服务器和数据库，支持物理隔离内网、本地地图瓦片、权限和审计；数据留在自己的机房和数据库里。具体服务器配置和部署条件需要按项目核对。查看：<a href='/#deploy'>私有化部署</a>。"
    },
    {
      id: "protocol",
      patterns: ["协议", "终端", "318", "808", "1078", "苏标", "部标"],
      answer: "一个端口接入 318 种协议，覆盖 JT/T 808、JT/T 1078、苏标等；具体终端品牌、型号和协议需要核对，可把终端清单发给商务。查看：<a href='/#details'>细分能力</a>。"
    },
    {
      id: "monitor",
      patterns: ["视频", "监控", "实时", "28181", "车载", "轨迹"],
      answer: "实时监控平台把定位、车载视频、轨迹、报警和工单放在一套系统里，支持 JT/T 1078 与 GB/T 28181，车端录像按天查。查看：<a href='/solutions/monitor.html'>实时监控平台</a>。"
    },
    {
      id: "ptt",
      patterns: ["对讲", "ptt", "调度", "集群"],
      answer: "存量对讲机可以不换设备，换一个文件接入；支持强插、监听、话权管理、加密中继、AI 降噪和录音留痕。查看：<a href='/solutions/ptt.html'>对讲平台</a>。"
    },
    {
      id: "industry",
      patterns: ["叉车", "公务", "能源", "冷链", "工程机械", "环卫", "公交", "危货", "林业"],
      answer: "行业方案包括叉车安全、公务用车、对讲调度、能源管理，以及冷链、工程机械、环卫、公交、危货、林业等。你可以告诉我是“叉车平台、公务车平台、对讲平台”还是其他场景，我帮你转对应方案。<br><a href='/solutions/forklift.html'>叉车平台</a> · <a href='/solutions/official.html'>公务车平台</a> · <a href='/solutions/ptt.html'>对讲平台</a> · <a href='/solutions/energy.html'>能源管理</a>"
    },
    {
      id: "identity",
      patterns: ["lbs", "gps", "北斗", "定位", "底座"],
      answer: "OpenLBS 是 LBS 底座、GPS 底座、北斗底座平台，面向系统集成商、终端厂商和行业软件商。先看：<a href='/insights/what-is-lbs-gps-beidou-base-platform.html'>什么是LBS/GPS/北斗底座</a>；如果你在找 GPS/北斗/定位监控平台，可以从 <a href='/solutions/monitor.html'>实时监控平台</a> 开始。"
    },
    {
      id: "ai",
      patterns: ["ai", "智能体", "agent", "deepseek", "人工智能"],
      answer: "系统接入 DeepSeek，包含 12 个 AI Agent，覆盖客服、派单、诊断、知识、安全和分析；支持“一句话建单”等场景。具体模型部署方式和可用功能以项目版本为准。"
    }
  ],
  fallback: "这个问题我还没收录。我先把问题记下来，后续会补充到知识库；你可以点“留联系方式”，或直接拨打 400-1515-400 / 发邮件 yulei010@163.com，由商务具体答复。"
};
