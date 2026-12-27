/* OpenLBS auto-service knowledge base. Update this file when new questions appear. */
window.OPENLBS_KB = {
  quick: [{
    id: "protocol",
    label: "Quels protocoles sont pris en charge ?"
  }, {
    id: "deploy",
    label: "Peut-il \xEAtre d\xE9ploy\xE9 en priv\xE9 ?"
  }, {
    id: "monitor",
    label: "Surveillance/vid\xE9o en temps r\xE9el"
  }, {
    id: "ptt",
    label: "Comment acc\xE9der \xE0 l&#39;interphone ?"
  }, {
    id: "boundaries",
    label: "Un seul Beidou/FOTA est-il pris en charge\xA0?"
  }, {
    id: "tender",
    label: "Exigences en mati\xE8re d&#39;appel d&#39;offres et de passation des march\xE9s"
  }, {
    id: "price",
    label: "Prix/Coop\xE9ration"
  }, {
    id: "demo",
    label: "Voir la plateforme de d\xE9monstration"
  }, {
    id: "contact",
    label: "Laisser les coordonn\xE9es"
  }],
  topics: [{
    id: "contact",
    patterns: ["Artificiel", "Coordonn\xE9es", "Num\xE9ro de contact", "T\xE9l\xE9phone", "Mail", "Identifiant WeChat", "Ajouter WeChat", "Contact WeChat", "service client", "Transfert en entreprise", "vous contacter", "Comment contacter"],
    action: "form",
    answer: "Vous pouvez contacter directement\xA0: <a href='tel:4001515400'>400-1515-400</a> ou envoyer un e-mail \xE0 <a href='mailto:yulei010@163.com'>yulei010@163.com</a> . Vous pouvez \xE9galement laisser votre titre et vos coordonn\xE9es, et je les enregistrerai et les transf\xE9rerai au service commercial\xA0; les probl\xE8mes complexes seront transf\xE9r\xE9s \xE0 une confirmation manuelle et nous ne nous promettons ni le prix ni le d\xE9lai de livraison."
  }, {
    id: "demo",
    patterns: ["D\xE9mo", "demo", "exp\xE9rience", "essayer"],
    answer: "Plateforme de d\xE9monstration : <a href='https://voice.zwlbs.com:8433/' target='_blank' rel='noopener noreferrer'>voice.zwlbs.com:8433 \u2197</a> . Le compte de d\xE9monstration du personnage se trouve dans la zone \xAB Exp\xE9rience en ligne \xBB du site officiel ; veuillez ne pas saisir d&#39;\xE9quipement r\xE9el, de trajectoires de v\xE9hicules ou de donn\xE9es personnelles sensibles dans l&#39;environnement de d\xE9monstration."
  }, {
    id: "tender",
    patterns: ["Tendre", "tendre", "Document d&#39;appel d&#39;offres", "Exigences en mati\xE8re d&#39;approvisionnement", "Annonce d&#39;approvisionnement", "Exigences du projet", "rfp"],
    answer: "Le site officiel propose une observation de la demande en mati\xE8re de march\xE9s publics. Vous pouvez d&#39;abord examiner les exigences d&#39;appel d&#39;offres de diverses industries\xA0:<a href='/insights/index.html'>\xA0Observation de la demande d&#39;approvisionnement</a> . Si vous r\xE9alisez un projet ou un appel d&#39;offres, veuillez envoyer les exigences d&#39;approvisionnement, le mod\xE8le/protocole du terminal, la carte et les exigences de d\xE9ploiement au propri\xE9taire de l&#39;entreprise. Nous v\xE9rifierons d&#39;abord lesquels peuvent \xEAtre directement pris en charge par la base et lesquels n\xE9cessitent des terminaux/logiciels/partenaires d&#39;int\xE9gration avant de tirer une conclusion."
  }, {
    id: "price",
    patterns: ["prix", "Combien", "co\xFBt", "citation", "SONNER", "Budget", "Est-ce cher?"],
    answer: "Le prix sera \xE9valu\xE9 en fonction de la m\xE9thode de d\xE9ploiement, de la taille du terminal, des modules fonctionnels et du mod\xE8le de coop\xE9ration. Le site officiel ne divulgue pas de cotations fixes. Nous prenons en charge le d\xE9ploiement priv\xE9, les licences de code source, la coop\xE9ration OEM, le d\xE9veloppement de projets personnalis\xE9s et l&#39;int\xE9gration de logiciels et de mat\xE9riel\xA0; la port\xE9e et les conditions sp\xE9cifiques sont soumises \xE0 l\u2019\xE9valuation et \xE0 l\u2019accord du projet. Laissez vos coordonn\xE9es et laissez l\u2019entreprise confirmer selon votre sc\xE9nario."
  }, {
    id: "modes",
    patterns: ["Code source", "oem", "coop\xE9rer", "par int\xE9rim", "canal", "OEM", "Autoriser"],
    answer: "Prend en charge cinq mod\xE8les de coop\xE9ration\xA0: d\xE9ploiement priv\xE9, licence de code source, coop\xE9ration OEM, d\xE9veloppement de personnalisation de projet et int\xE9gration logicielle et mat\xE9rielle. La port\xE9e de l&#39;autorisation, le num\xE9ro du projet, la redistribution et les limites du soutien sont soumis \xE0 l&#39;\xE9valuation et \xE0 l&#39;accord du projet."
  }, {
    id: "boundaries",
    patterns: ["Shan Beidou", "mode unique", "fota", "Couper l&#39;huile", "Applet WeChat", "Mini-programme", "Carte de Baidu", "carte du ciel", "Tencent : carte", "api", "Documentation des interfaces", "localisation", "webrtc", "veille chaude", "s\xE9curit\xE9 active", "Approbation", "envoyer une voiture", "Plusieurs cartes", "Acc\xE8s transparent"],
    answer: "Ces capacit\xE9s ne peuvent pas \xEAtre confirm\xE9es par le seul nom du produit\xA0: certaines d\xE9pendent du terminal/protocole, de la licence de la carte, de la version du produit ou de partenaires tiers. Les \xE9l\xE9ments qui ne sont pas publiquement engag\xE9s sur le site officiel (tels que Beidou, FOTA, les mini-programmes WeChat, Baidu/Tiantu/Tencent Maps, la s\xE9curit\xE9 active, la localisation, l&#39;API standard, l&#39;envoi t\xE9l\xE9phonique/WebRTC, etc.) doivent \xEAtre v\xE9rifi\xE9s projet par projet. Veuillez laisser vos besoins d&#39;achat ou votre liste de terminaux, et la r\xE9union d&#39;affaires vous donnera une r\xE9ponse pr\xE9cise apr\xE8s confirmation."
  }, {
    id: "deploy",
    patterns: ["Privatisation", "d\xE9ployer", "Intranet", "locale", "salle des machines", "Auto-construit", "Hors ligne"],
    answer: "soutien. OpenLBS peut \xEAtre d\xE9ploy\xE9 sur des serveurs et des bases de donn\xE9es appartenant au client, prenant en charge les intranets physiquement isol\xE9s, les tuiles de cartes locales, les autorisations et l&#39;audit\xA0; les donn\xE9es restent dans sa propre salle des serveurs et sa propre base de donn\xE9es. Les conditions sp\xE9cifiques de configuration et de d\xE9ploiement du serveur doivent \xEAtre v\xE9rifi\xE9es projet par projet. Voir : <a href='/#deploy'>D\xE9ploiement priv\xE9</a> ."
  }, {
    id: "protocol",
    patterns: ["protocole", "Terminal", "318", "808", "1078", "Su Biao", "Norme minist\xE9rielle"],
    answer: "Un port peut acc\xE9der \xE0 318 protocoles, couvrant JT/T 808, JT/T 1078, la norme Su, etc. La marque, le mod\xE8le et le protocole sp\xE9cifiques du terminal doivent \xEAtre v\xE9rifi\xE9s et la liste des terminaux peut \xEAtre envoy\xE9e \xE0 l&#39;entreprise. Consultez : <a href='/#details'>Capacit\xE9s de segmentation</a> ."
  }, {
    id: "monitor",
    patterns: ["vid\xE9o", "moniteur", "temps r\xE9el", "28181", "Mont\xE9 sur v\xE9hicule", "trajectoire"],
    answer: "La plateforme de surveillance en temps r\xE9el int\xE8gre le positionnement, la vid\xE9o du v\xE9hicule, les traces, les alarmes et les bons de travail dans un seul syst\xE8me. Il prend en charge JT/T 1078 et GB/T 28181, et les enregistrements vid\xE9o des v\xE9hicules sont v\xE9rifi\xE9s quotidiennement. Vue\xA0:<a href='/solutions/monitor.html'>\xA0Plateforme de surveillance en temps r\xE9el</a> ."
  }, {
    id: "ptt",
    patterns: ["interphone", "ptt", "Planification", "grappe"],
    answer: "Les talkies-walkies existants sont accessibles en modifiant un fichier sans changer d&#39;appareil\xA0; ils prennent en charge l&#39;insertion forc\xE9e, la surveillance, la gestion vocale, le relais crypt\xE9, la r\xE9duction du bruit de l&#39;IA et l&#39;enregistrement des traces. D\xE9couvrez\xA0: <a href='/solutions/ptt.html'>Plateforme d&#39;interphonie</a> ."
  }, {
    id: "industry",
    patterns: ["chariot \xE9l\xE9vateur", "affaires officielles", "\xE9nergie", "cha\xEEne du froid", "Engins de chantier", "Sanitaire", "bus", "Marchandises dangereuses", "sylviculture"],
    answer: "Les solutions industrielles incluent la s\xE9curit\xE9 des chariots \xE9l\xE9vateurs, les v\xE9hicules officiels, la r\xE9partition par interphone, la gestion de l&#39;\xE9nergie, ainsi que la cha\xEEne du froid, les engins de chantier, l&#39;assainissement, les transports publics, les marchandises dangereuses, la foresterie, etc. Vous pouvez me dire s&#39;il s&#39;agit d&#39;une \xAB plateforme pour chariots \xE9l\xE9vateurs, plateforme de v\xE9hicules officiels, plateforme d&#39;interphonie \xBB ou d&#39;autres sc\xE9narios, et je vous aiderai \xE0 passer \xE0 la solution correspondante.<br> <a href='/solutions/forklift.html'>Plateforme pour chariots \xE9l\xE9vateurs</a> \xB7 <a href='/solutions/official.html'>Plateforme de v\xE9hicules officiels</a> \xB7 <a href='/solutions/ptt.html'>Plateforme d&#39;interphonie</a> \xB7 <a href='/solutions/energy.html'>Gestion de l&#39;\xE9nergie</a>"
  }, {
    id: "identity",
    patterns: ["lbs", "gps", "Beid\xF4", "position", "Base"],
    answer: "OpenLBS est une plate-forme de base LBS, de base GPS et de base Beidou, ciblant les int\xE9grateurs de syst\xE8mes, les fabricants de terminaux et les fournisseurs de logiciels industriels. Voyons d&#39;abord\xA0: <a href='/insights/what-is-lbs-gps-beidou-base-platform.html'>Qu&#39;est-ce que la base LBS/GPS/Beidou</a>\xA0; Si vous recherchez une plateforme de surveillance GPS/Beidou/positionnement, vous pouvez commencer par <a href='/solutions/monitor.html'>la plateforme de surveillance en temps r\xE9el</a> ."
  }, {
    id: "ai",
    patterns: ["ai", "agent", "agent", "deepseek", "IA"],
    answer: "Le syst\xE8me est connect\xE9 \xE0 DeepSeek et comprend 12 agents IA, couvrant le service client, l&#39;exp\xE9dition des commandes, le diagnostic, les connaissances, la s\xE9curit\xE9 et l&#39;analyse\xA0; il prend en charge des sc\xE9narios tels que \xAB cr\xE9er une commande en une phrase \xBB. La m\xE9thode de d\xE9ploiement du mod\xE8le sp\xE9cifique et les fonctions disponibles d\xE9pendent de la version du projet."
  }],
  fallback: "Je n&#39;ai pas encore inclus cette question. J&#39;\xE9crirai d&#39;abord les questions, et je les ajouterai \xE0 la base de connaissances plus tard\xA0; vous pouvez cliquer sur \xAB\xA0laisser les informations de contact\xA0\xBB ou appeler directement le 400-1515-400 / envoyer un e-mail \xE0 yulei010@163.com, et le service commercial vous donnera une r\xE9ponse d\xE9taill\xE9e."
};