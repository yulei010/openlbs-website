/* OpenLBS auto-service knowledge base. Update this file when new questions appear. */
window.OPENLBS_KB = {
  quick: [{
    id: "protocol",
    label: "\xBFQu\xE9 protocolos son compatibles?"
  }, {
    id: "deploy",
    label: "\xBFSe puede implementar de forma privada?"
  }, {
    id: "monitor",
    label: "Monitoreo/v\xEDdeo en tiempo real"
  }, {
    id: "ptt",
    label: "\xBFC\xF3mo acceder al intercomunicador?"
  }, {
    id: "boundaries",
    label: "\xBFSe admite un solo Beidou/FOTA?"
  }, {
    id: "tender",
    label: "Requisitos de licitaci\xF3n/adquisici\xF3n"
  }, {
    id: "price",
    label: "Precio/Cooperaci\xF3n"
  }, {
    id: "demo",
    label: "Ver plataforma de demostraci\xF3n"
  }, {
    id: "contact",
    label: "dejar informaci\xF3n de contacto"
  }],
  topics: [{
    id: "contact",
    patterns: ["Artificial", "Informaci\xF3n del contacto", "N\xFAmero de contacto", "Tel\xE9fono", "Correo", "ID de WeChat", "Agregar WeChat", "Contacto WeChat", "servicio al cliente", "Transferencia a negocio", "contactarte", "Como contactar"],
    action: "form",
    answer: "Puede comunicarse directamente: <a href='tel:4001515400'>400-1515-400</a> , o enviar un correo electr\xF3nico a <a href='mailto:yulei010@163.com'>yulei010@163.com</a> . Tambi\xE9n puede dejar su cargo e informaci\xF3n de contacto, los registrar\xE9 y los transferir\xE9 al departamento comercial; Los problemas complejos se transferir\xE1n a la confirmaci\xF3n manual y no nos prometeremos el precio ni el alcance de la entrega."
  }, {
    id: "demo",
    patterns: ["Manifestaci\xF3n", "demo", "experiencia", "probar"],
    answer: "Plataforma de demostraci\xF3n: <a href='https://voice.zwlbs.com:8433/' target='_blank' rel='noopener noreferrer'>voice.zwlbs.com:8433 \u2197</a> . La cuenta de demostraci\xF3n del personaje se encuentra en el \xE1rea &quot;Experiencia en l\xEDnea&quot; del sitio web oficial; No introduzca equipos reales, trayectorias de veh\xEDculos ni datos personales sensibles en el entorno de demostraci\xF3n."
  }, {
    id: "tender",
    patterns: ["Licitaci\xF3n", "licitaci\xF3n", "Documento de licitaci\xF3n", "Requisitos de adquisici\xF3n", "Anuncio de Adquisici\xF3n", "Requisitos del proyecto", "rfp"],
    answer: "El sitio web oficial tiene observaci\xF3n de la demanda de contrataci\xF3n p\xFAblica. Primero puede observar los requisitos de licitaci\xF3n de varias industrias: <a href='/insights/index.html'>Observaci\xF3n de la demanda de adquisiciones</a> . Si est\xE1 realizando un proyecto o licitando, env\xEDe los requisitos de adquisici\xF3n, el modelo/protocolo de terminal, el mapa y los requisitos de implementaci\xF3n al propietario de la empresa. Primero comprobaremos cu\xE1les pueden ser manejados directamente por la base y cu\xE1les requieren terminales/software/socios de integraci\xF3n antes de llegar a una conclusi\xF3n."
  }, {
    id: "price",
    patterns: ["precio", "Cu\xE1nto", "costo", "cita", "PEAJE", "Presupuesto", "\xBFEs caro?"],
    answer: "El precio se evaluar\xE1 en funci\xF3n del m\xE9todo de implementaci\xF3n, el tama\xF1o del terminal, los m\xF3dulos funcionales y el modelo de cooperaci\xF3n. El sitio web oficial no publica cotizaciones fijas. Apoyamos la implementaci\xF3n privada, la concesi\xF3n de licencias de c\xF3digo fuente, la cooperaci\xF3n OEM, el desarrollo de proyectos personalizados y la integraci\xF3n de software y hardware; el alcance y los t\xE9rminos espec\xEDficos est\xE1n sujetos a la evaluaci\xF3n y acuerdo del proyecto. Deje su informaci\xF3n de contacto y deje que la empresa confirme seg\xFAn su escenario."
  }, {
    id: "modes",
    patterns: ["c\xF3digo fuente", "oem", "cooperar", "interino", "canal", "OEM", "Autorizar"],
    answer: "Admite cinco modelos de cooperaci\xF3n: implementaci\xF3n privada, licencia de c\xF3digo fuente, cooperaci\xF3n OEM, desarrollo de personalizaci\xF3n de proyectos e integraci\xF3n de software y hardware. El alcance de la autorizaci\xF3n, el n\xFAmero del proyecto, la redistribuci\xF3n y los l\xEDmites de soporte est\xE1n sujetos a la evaluaci\xF3n y acuerdo del proyecto."
  }, {
    id: "boundaries",
    patterns: ["Shan Beidou", "modo \xFAnico", "fota", "cortar el aceite", "subprograma WeChat", "Mini programa", "mapa de Baidu", "mapa del cielo", "Mapa de Tencent", "api", "Documentaci\xF3n de la interfaz", "localizaci\xF3n", "webrtc", "modo de espera activo", "seguridad activa", "Aprobaci\xF3n", "enviar un auto", "M\xFAltiples mapas", "Acceso perfecto"],
    answer: "Estas capacidades no pueden confirmarse \xFAnicamente con el nombre del producto: algunas dependen del terminal/protocolo, la licencia de mapas, la versi\xF3n del producto o los socios externos. Los elementos que no se comprometen p\xFAblicamente en el sitio web oficial (como Beidou, FOTA, miniprogramas WeChat, Baidu/Tiantu/Tencent Maps, seguridad activa, localizaci\xF3n, API est\xE1ndar, despacho telef\xF3nico/WebRTC, etc.) deben verificarse proyecto por proyecto. Deje sus requisitos de compra o lista de terminales y la reuni\xF3n de negocios le dar\xE1 una respuesta precisa despu\xE9s de la confirmaci\xF3n."
  }, {
    id: "deploy",
    patterns: ["Privatizaci\xF3n", "desplegar", "Intranet", "local", "sala de m\xE1quinas", "autoconstruido", "Desconectado"],
    answer: "apoyo. OpenLBS se puede implementar en servidores y bases de datos propiedad del cliente, admitiendo intranets f\xEDsicamente aisladas, mosaicos de mapas locales, permisos y auditor\xEDa; los datos permanecen en su propia sala de ordenadores y base de datos. Las condiciones espec\xEDficas de configuraci\xF3n e implementaci\xF3n del servidor deben verificarse proyecto por proyecto. Ver: <a href='/#deploy'>Despliegue Privatizado</a> ."
  }, {
    id: "protocol",
    patterns: ["protocolo", "Terminal", "318", "808", "1078", "Su Biao", "est\xE1ndar del ministerio"],
    answer: "Un puerto puede acceder a 318 protocolos, que cubren JT/T 808, JT/T 1078, est\xE1ndar Su, etc. Es necesario verificar la marca, el modelo y el protocolo del terminal espec\xEDfico, y la lista de terminales se puede enviar a la empresa. Consulte: <a href='/#details'>Capacidades de segmentaci\xF3n</a> ."
  }, {
    id: "monitor",
    patterns: ["video", "monitor", "tiempo real", "28181", "Montado en veh\xEDculo", "trayectoria"],
    answer: "La plataforma de monitoreo en tiempo real integra posicionamiento, video de veh\xEDculos, seguimientos, alarmas y \xF3rdenes de trabajo en un solo sistema. Es compatible con JT/T 1078 y GB/T 28181, y las grabaciones de v\xEDdeo del veh\xEDculo se comprueban diariamente. Ver: <a href='/solutions/monitor.html'>Plataforma de monitoreo en tiempo real</a> ."
  }, {
    id: "ptt",
    patterns: ["intercomunicador", "ptt", "Programaci\xF3n", "grupo"],
    answer: "Se puede acceder a los walkie-talkies existentes cambiando un archivo sin cambiar el dispositivo; Admiten inserci\xF3n forzada, monitoreo, gesti\xF3n de voz, retransmisi\xF3n cifrada, reducci\xF3n de ruido de IA y grabaci\xF3n de rastros. Consulta: <a href='/solutions/ptt.html'>Plataforma de Intercomunicaci\xF3n</a> ."
  }, {
    id: "industry",
    patterns: ["m\xE1quina elevadora", "negocio oficial", "energ\xEDa", "cadena de frio", "Maquinaria de construcci\xF3n", "Saneamiento", "autob\xFAs", "Mercanc\xEDas peligrosas", "silvicultura"],
    answer: "Las soluciones industriales incluyen seguridad de montacargas, veh\xEDculos oficiales, despacho de intercomunicadores, gesti\xF3n de energ\xEDa, as\xED como cadena de fr\xEDo, maquinaria de construcci\xF3n, saneamiento, transporte p\xFAblico, mercanc\xEDas peligrosas, silvicultura, etc. Puede decirme si se trata de una &quot;plataforma de montacargas, plataforma de veh\xEDculos oficiales, plataforma de intercomunicaci\xF3n&quot; u otros escenarios, y le ayudar\xE9 a cambiar a la soluci\xF3n correspondiente.<br> <a href='/solutions/forklift.html'>Plataforma carretilla elevadora</a> \xB7 <a href='/solutions/official.html'>Plataforma oficial para veh\xEDculos</a> \xB7 <a href='/solutions/ptt.html'>Plataforma de intercomunicaci\xF3n</a> \xB7 <a href='/solutions/energy.html'>Gesti\xF3n energ\xE9tica</a>"
  }, {
    id: "identity",
    patterns: ["lbs", "gps", "Beidou", "posici\xF3n", "Base"],
    answer: "OpenLBS es una plataforma base LBS, base GPS y base Beidou, dirigida a integradores de sistemas, fabricantes de terminales y proveedores de software industrial. Veamos primero: <a href='/insights/what-is-lbs-gps-beidou-base-platform.html'>\xBFQu\xE9 es la base LBS/GPS/Beidou</a> ? Si est\xE1 buscando una plataforma de monitoreo de posicionamiento/GPS/Beidou, puede comenzar con <a href='/solutions/monitor.html'>la plataforma de monitoreo en tiempo real</a> ."
  }, {
    id: "ai",
    patterns: ["ai", "agente", "agent", "deepseek", "AI"],
    answer: "El sistema est\xE1 conectado a DeepSeek e incluye 12 Agentes de IA, que cubren atenci\xF3n al cliente, despacho de pedidos, diagn\xF3stico, conocimiento, seguridad y an\xE1lisis; admite escenarios como &quot;crear un orden en una oraci\xF3n&quot;. El m\xE9todo de implementaci\xF3n del modelo espec\xEDfico y las funciones disponibles est\xE1n sujetos a la versi\xF3n del proyecto."
  }],
  fallback: "No he incluido esta pregunta todav\xEDa. Primero escribir\xE9 las preguntas y luego las agregar\xE9 a la base de conocimientos; puede hacer clic en &quot;dejar informaci\xF3n de contacto&quot; o llamar directamente al 400-1515-400 / enviar un correo electr\xF3nico a yulei010@163.com y el departamento comercial le dar\xE1 una respuesta detallada."
};