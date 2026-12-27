/* OpenLBS auto-service knowledge base. Update this file when new questions appear. */
window.OPENLBS_KB = {
  quick: [{
    id: "protocol",
    label: "What protocols are supported?"
  }, {
    id: "deploy",
    label: "Can it be deployed privately?"
  }, {
    id: "monitor",
    label: "Real-time monitoring/video"
  }, {
    id: "ptt",
    label: "How to access intercom?"
  }, {
    id: "boundaries",
    label: "Is single Beidou/FOTA supported?"
  }, {
    id: "tender",
    label: "Tendering/Procurement Requirements"
  }, {
    id: "price",
    label: "Price/Cooperation"
  }, {
    id: "demo",
    label: "See demo platform"
  }, {
    id: "contact",
    label: "Leave contact information"
  }],
  topics: [{
    id: "contact",
    patterns: ["Artificial", "Contact information", "Contact number", "Telephone", "Mail", "WeChat ID", "Add WeChat", "WeChat contact", "customer service", "Transfer to business", "contact you", "How to contact"],
    action: "form",
    answer: "You can contact directly: <a href='tel:4001515400'>400-1515-400</a> , or send an email to <a href='mailto:yulei010@163.com'>yulei010@163.com</a> . You can also leave your title and contact information, and I will record it and transfer it to the business department; complex issues will be transferred to manual confirmation, and we will not promise the price or delivery scope for us."
  }, {
    id: "demo",
    patterns: ["Demo", "demo", "experience", "try out"],
    answer: "Demo platform: <a href='https://voice.zwlbs.com:8433/' target='_blank' rel='noopener noreferrer'>voice.zwlbs.com:8433 \u2197</a> . The character demonstration account is in the &quot;Online Experience&quot; area of \u200B\u200Bthe official website; please do not enter real equipment, vehicle trajectories or personal sensitive data in the demonstration environment."
  }, {
    id: "tender",
    patterns: ["Tender", "tender", "Tender document", "Procurement requirements", "Procurement Announcement", "Project requirements", "rfp"],
    answer: "The official website has public procurement demand observation. You can first look at the bidding requirements of various industries: <a href='/insights/index.html'>Procurement Demand Observation</a> . If you are doing a project or bidding, please send the procurement requirements, terminal model/protocol, map and deployment requirements to the business owner. We will first check which ones can be directly handled by the base and which ones require terminals/software/integration partners before making a conclusion."
  }, {
    id: "price",
    patterns: ["price", "How much", "cost", "quote", "TOLL", "Budget", "Is it expensive?"],
    answer: "The price will be evaluated based on the deployment method, terminal size, functional modules and cooperation model. The official website does not disclose fixed quotations. We support private deployment, source code licensing, OEM cooperation, customized project development, and software and hardware integration; the specific scope and terms are subject to project evaluation and agreement. Leave your contact information and let the business confirm according to your scenario."
  }, {
    id: "modes",
    patterns: ["Source code", "oem", "cooperate", "acting", "channel", "OEM", "Authorize"],
    answer: "Supports five cooperation models: private deployment, source code licensing, OEM cooperation, project customization development, and software and hardware integration. Authorization scope, project number, redistribution and support boundaries are subject to project evaluation and agreement."
  }, {
    id: "boundaries",
    patterns: ["Shan Beidou", "single mode", "fota", "Cut off oil", "WeChat applet", "Mini program", "Baidu map", "sky map", "Tencent Map", "api", "Interface documentation", "localization", "webrtc", "hot standby", "active safety", "Approval", "dispatch a car", "Multiple maps", "Seamless access"],
    answer: "These capabilities cannot be confirmed by the product name alone: \u200B\u200Bsome depend on the terminal/protocol, map licensing, product version or third-party partners. Items that are not publicly committed on the official website (such as Beidou, FOTA, WeChat mini-programs, Baidu/Tiantu/Tencent Maps, active security, localization, standard API, phone dispatch/WebRTC, etc.) need to be verified on a project-by-project basis. Please leave your purchasing requirements or terminal list, and the business meeting will give you an accurate reply after confirmation."
  }, {
    id: "deploy",
    patterns: ["Privatization", "deploy", "Intranet", "local", "engine room", "Self-built", "Offline"],
    answer: "support. OpenLBS can be deployed to customer-owned servers and databases, supporting physically isolated intranets, local map tiles, permissions and auditing; the data remains in its own server room and database. Specific server configuration and deployment conditions need to be checked on a project-by-project basis. See: <a href='/#deploy'>Privatized Deployment</a> ."
  }, {
    id: "protocol",
    patterns: ["protocol", "terminal", "318", "808", "1078", "Su Biao", "Ministry standard"],
    answer: "One port can access 318 protocols, covering JT/T 808, JT/T 1078, Su standard, etc. The specific terminal brand, model and protocol need to be checked, and the terminal list can be sent to the business. Check out: <a href='/#details'>Segmentation capabilities</a> ."
  }, {
    id: "monitor",
    patterns: ["video", "monitor", "real time", "28181", "Vehicle mounted", "trajectory"],
    answer: "The real-time monitoring platform integrates positioning, vehicle video, tracks, alarms and work orders into one system. It supports JT/T 1078 and GB/T 28181, and vehicle video recordings are checked on a daily basis. View: <a href='/solutions/monitor.html'>Real-time monitoring platform</a> ."
  }, {
    id: "ptt",
    patterns: ["intercom", "ptt", "Scheduling", "cluster"],
    answer: "Existing walkie-talkies can be accessed by changing a file without changing the device; they support forced insertion, monitoring, voice management, encrypted relay, AI noise reduction and recording traces. Check out: <a href='/solutions/ptt.html'>Intercom Platform</a> ."
  }, {
    id: "industry",
    patterns: ["forklift", "official business", "energy", "Cold chain", "Construction machinery", "Sanitation", "bus", "Dangerous goods", "forestry"],
    answer: "Industry solutions include forklift safety, official vehicles, intercom dispatching, energy management, as well as cold chain, construction machinery, sanitation, public transportation, dangerous goods, forestry, etc. You can tell me whether it is a &quot;forklift platform, official vehicle platform, intercom platform&quot; or other scenarios, and I will help you switch to the corresponding solution.<br> <a href='/solutions/forklift.html'>Forklift platform</a> \xB7 <a href='/solutions/official.html'>Official vehicle platform</a> \xB7 <a href='/solutions/ptt.html'>Intercom platform</a> \xB7 <a href='/solutions/energy.html'>Energy management</a>"
  }, {
    id: "identity",
    patterns: ["lbs", "gps", "Beidou", "position", "Base"],
    answer: "OpenLBS is an LBS base, GPS base, and Beidou base platform, targeting system integrators, terminal manufacturers, and industry software vendors. Let\u2019s first look at: <a href='/insights/what-is-lbs-gps-beidou-base-platform.html'>What is LBS/GPS/Beidou base</a> ; if you are looking for GPS/Beidou/positioning monitoring platform, you can start with <a href='/solutions/monitor.html'>the real-time monitoring platform</a> ."
  }, {
    id: "ai",
    patterns: ["ai", "agent", "agent", "deepseek", "AI"],
    answer: "The system is connected to DeepSeek and includes 12 AI Agents, covering customer service, order dispatch, diagnosis, knowledge, security and analysis; it supports scenarios such as &quot;creating an order in one sentence&quot;. The specific model deployment method and available functions are subject to the project version."
  }],
  fallback: "I haven&#39;t included this question yet. I will write down the questions first, and will add them to the knowledge base later; you can click &quot;leave contact information&quot;, or directly call 400-1515-400 / send an email to yulei010@163.com, and the business department will give you a detailed reply."
};