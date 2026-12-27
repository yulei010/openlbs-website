/* OpenLBS auto-service knowledge base. Update this file when new questions appear. */
window.OPENLBS_KB = {
  quick: [{
    id: "protocol",
    label: "Quais protocolos s\xE3o suportados?"
  }, {
    id: "deploy",
    label: "Pode ser implantado de forma privada?"
  }, {
    id: "monitor",
    label: "Monitoramento/v\xEDdeo em tempo real"
  }, {
    id: "ptt",
    label: "Como acessar o interfone?"
  }, {
    id: "boundaries",
    label: "O Beidou/FOTA \xFAnico \xE9 compat\xEDvel?"
  }, {
    id: "tender",
    label: "Requisitos de licita\xE7\xE3o/aquisi\xE7\xE3o"
  }, {
    id: "price",
    label: "Pre\xE7o/Coopera\xE7\xE3o"
  }, {
    id: "demo",
    label: "Veja a plataforma de demonstra\xE7\xE3o"
  }, {
    id: "contact",
    label: "Deixe informa\xE7\xF5es de contato"
  }],
  topics: [{
    id: "contact",
    patterns: ["Artificial", "Informa\xE7\xF5es de contato", "N\xFAmero de contato", "Telefone", "Correspond\xEAncia", "ID do WeChat", "Adicionar WeChat", "Contato WeChat", "atendimento ao Cliente", "Transfer\xEAncia para empresa", "entrar em contato com voc\xEA", "Como entrar em contato"],
    action: "form",
    answer: "Voc\xEA pode entrar em contato diretamente: <a href='tel:4001515400'>400-1515-400</a> ou enviar um e-mail para <a href='mailto:yulei010@163.com'>yulei010@163.com</a> . Voc\xEA tamb\xE9m pode deixar seu cargo e informa\xE7\xF5es de contato, e eu registrarei e transferirei para o departamento comercial; quest\xF5es complexas ser\xE3o transferidas para confirma\xE7\xE3o manual e n\xE3o prometeremos o pre\xE7o ou o escopo de entrega para n\xF3s."
  }, {
    id: "demo",
    patterns: ["Demonstra\xE7\xE3o", "demo", "experi\xEAncia", "experimentar"],
    answer: "Plataforma de demonstra\xE7\xE3o: <a href='https://voice.zwlbs.com:8433/' target='_blank' rel='noopener noreferrer'>voice.zwlbs.com:8433 \u2197</a> . A conta de demonstra\xE7\xE3o do personagem est\xE1 na \xE1rea \u201CExperi\xEAncia Online\u201D do site oficial; por favor, n\xE3o insira equipamentos reais, trajet\xF3rias de ve\xEDculos ou dados pessoais confidenciais no ambiente de demonstra\xE7\xE3o."
  }, {
    id: "tender",
    patterns: ["Macio", "macio", "Documento de concurso", "Requisitos de aquisi\xE7\xE3o", "An\xFAncio de aquisi\xE7\xE3o", "Requisitos do projeto", "rfp"],
    answer: "O site oficial possui observa\xE7\xE3o da demanda de compras p\xFAblicas. Voc\xEA pode primeiro observar os requisitos de licita\xE7\xE3o de v\xE1rios setores: <a href='/insights/index.html'>Observa\xE7\xE3o da demanda de compras</a> . Se voc\xEA estiver realizando um projeto ou licita\xE7\xE3o, envie os requisitos de aquisi\xE7\xE3o, modelo/protocolo do terminal, mapa e requisitos de implanta\xE7\xE3o ao propriet\xE1rio da empresa. Verificaremos primeiro quais podem ser tratados diretamente pela base e quais requerem terminais/software/parceiros de integra\xE7\xE3o antes de tirar uma conclus\xE3o."
  }, {
    id: "price",
    patterns: ["pre\xE7o", "Quanto", "custo", "citar", "PED\xC1GIO", "Or\xE7amento", "\xC9 muito caro?"],
    answer: "O pre\xE7o ser\xE1 avaliado com base no m\xE9todo de implanta\xE7\xE3o, tamanho do terminal, m\xF3dulos funcionais e modelo de coopera\xE7\xE3o. O site oficial n\xE3o divulga cota\xE7\xF5es fixas. Apoiamos implanta\xE7\xE3o privada, licenciamento de c\xF3digo-fonte, coopera\xE7\xE3o OEM, desenvolvimento de projetos personalizados e integra\xE7\xE3o de software e hardware; o escopo e os termos espec\xEDficos est\xE3o sujeitos \xE0 avalia\xE7\xE3o e acordo do projeto. Deixe seus dados de contato e deixe a empresa confirmar de acordo com o seu cen\xE1rio."
  }, {
    id: "modes",
    patterns: ["C\xF3digo fonte", "oem", "cooperar", "atuando", "canal", "OEM", "Autorizar"],
    answer: "Suporta cinco modelos de coopera\xE7\xE3o: implanta\xE7\xE3o privada, licenciamento de c\xF3digo-fonte, coopera\xE7\xE3o OEM, desenvolvimento de customiza\xE7\xE3o de projetos e integra\xE7\xE3o de software e hardware. O escopo da autoriza\xE7\xE3o, o n\xFAmero do projeto, a redistribui\xE7\xE3o e os limites de apoio est\xE3o sujeitos \xE0 avalia\xE7\xE3o e acordo do projeto."
  }, {
    id: "boundaries",
    patterns: ["Shan Beidou", "modo \xFAnico", "fota", "Corte o \xF3leo", "Miniaplicativo WeChat", "Miniprograma", "Mapa Baidu", "mapa do c\xE9u", "Mapa Tencent", "api", "Documenta\xE7\xE3o de interface", "localiza\xE7\xE3o", "webrtc", "espera quente", "seguran\xE7a ativa", "Aprova\xE7\xE3o", "despachar um carro", "V\xE1rios mapas", "Acesso perfeito"],
    answer: "Esses recursos n\xE3o podem ser confirmados apenas pelo nome do produto: alguns dependem do terminal/protocolo, licenciamento do mapa, vers\xE3o do produto ou parceiros terceirizados. Itens que n\xE3o s\xE3o comprometidos publicamente no site oficial (como Beidou, FOTA, miniprogramas WeChat, Baidu/Tiantu/Tencent Maps, seguran\xE7a ativa, localiza\xE7\xE3o, API padr\xE3o, envio por telefone/WebRTC, etc.) precisam ser verificados projeto por projeto. Deixe seus requisitos de compra ou lista de terminais e a reuni\xE3o de neg\xF3cios lhe dar\xE1 uma resposta precisa ap\xF3s a confirma\xE7\xE3o."
  }, {
    id: "deploy",
    patterns: ["Privatiza\xE7\xE3o", "implantar", "Intranet", "local", "sala de m\xE1quinas", "Autoconstru\xEDdo", "Off-line"],
    answer: "apoiar. OpenLBS pode ser implantado em servidores e bancos de dados de propriedade do cliente, suportando intranets fisicamente isoladas, blocos de mapas locais, permiss\xF5es e auditoria; os dados permanecem em sala de inform\xE1tica e banco de dados pr\xF3prios. A configura\xE7\xE3o espec\xEDfica do servidor e as condi\xE7\xF5es de implanta\xE7\xE3o precisam ser verificadas projeto por projeto. Consulte: <a href='/#deploy'>Implanta\xE7\xE3o Privatizada</a> ."
  }, {
    id: "protocol",
    patterns: ["protocolo", "terminal", "318", "808", "1078", "Su Biao", "Padr\xE3o do minist\xE9rio"],
    answer: "Uma porta pode acessar 318 protocolos, cobrindo JT/T 808, JT/T 1078, padr\xE3o Su, etc. A marca, modelo e protocolo espec\xEDficos do terminal precisam ser verificados, e a lista de terminais pode ser enviada para a empresa. Confira: <a href='/#details'>Capacidades de segmenta\xE7\xE3o</a> ."
  }, {
    id: "monitor",
    patterns: ["v\xEDdeo", "monitor", "tempo real", "28181", "Montado em ve\xEDculo", "trajet\xF3ria"],
    answer: "A plataforma de monitoramento em tempo real integra posicionamento, v\xEDdeo do ve\xEDculo, rastreamentos, alarmes e ordens de servi\xE7o em um \xFAnico sistema. Ele suporta JT/T 1078 e GB/T 28181, e as grava\xE7\xF5es de v\xEDdeo do ve\xEDculo s\xE3o verificadas diariamente. Visualizar: <a href='/solutions/monitor.html'>Plataforma de monitoramento em tempo real</a> ."
  }, {
    id: "ptt",
    patterns: ["interfone", "ptt", "Agendamento", "conjunto"],
    answer: "Os walkie-talkies existentes podem ser acessados \u200B\u200Balterando um arquivo sem alterar o dispositivo; eles suportam inser\xE7\xE3o for\xE7ada, monitoramento, gerenciamento de voz, retransmiss\xE3o criptografada, redu\xE7\xE3o de ru\xEDdo de IA e rastreamento de grava\xE7\xE3o. Confira: <a href='/solutions/ptt.html'>Plataforma Intercom</a> ."
  }, {
    id: "industry",
    patterns: ["empilhadeira", "neg\xF3cio oficial", "energia", "cadeia de frio", "M\xE1quinas de constru\xE7\xE3o", "Saneamento", "\xF4nibus", "Mercadorias perigosas", "silvicultura"],
    answer: "As solu\xE7\xF5es da ind\xFAstria incluem seguran\xE7a de empilhadeiras, ve\xEDculos oficiais, despacho de intercomunica\xE7\xE3o, gerenciamento de energia, bem como cadeia de frio, m\xE1quinas de constru\xE7\xE3o, saneamento, transporte p\xFAblico, mercadorias perigosas, silvicultura, etc. Voc\xEA pode me dizer se \xE9 uma &quot;plataforma de empilhadeira, plataforma de ve\xEDculo oficial, plataforma de intercomunica\xE7\xE3o&quot; ou outros cen\xE1rios, e eu o ajudarei a mudar para a solu\xE7\xE3o correspondente.<br> <a href='/solutions/forklift.html'>Plataforma de empilhadeira</a> \xB7 <a href='/solutions/official.html'>Plataforma de ve\xEDculo oficial</a> \xB7 <a href='/solutions/ptt.html'>Plataforma de intercomunica\xE7\xE3o</a> \xB7 <a href='/solutions/energy.html'>Gest\xE3o de energia</a>"
  }, {
    id: "identity",
    patterns: ["lbs", "gps", "Beidou", "posi\xE7\xE3o", "Base"],
    answer: "OpenLBS \xE9 uma base LBS, base GPS e plataforma base Beidou, voltada para integradores de sistemas, fabricantes de terminais e fornecedores de software industrial. Vejamos primeiro: <a href='/insights/what-is-lbs-gps-beidou-base-platform.html'>O que \xE9 base LBS/GPS/Beidou</a> ; se voc\xEA estiver procurando uma plataforma de monitoramento GPS/Beidou/posicionamento, poder\xE1 come\xE7ar com <a href='/solutions/monitor.html'>a plataforma de monitoramento em tempo real</a> ."
  }, {
    id: "ai",
    patterns: ["ai", "agente", "agent", "deepseek", "IA"],
    answer: "O sistema est\xE1 conectado ao DeepSeek e inclui 12 Agentes de IA, abrangendo atendimento ao cliente, expedi\xE7\xE3o de pedidos, diagn\xF3stico, conhecimento, seguran\xE7a e an\xE1lise; suporta cen\xE1rios como \u201Ccriar um pedido em uma frase\u201D. O m\xE9todo espec\xEDfico de implanta\xE7\xE3o do modelo e as fun\xE7\xF5es dispon\xEDveis est\xE3o sujeitos \xE0 vers\xE3o do projeto."
  }],
  fallback: "Ainda n\xE3o inclu\xED esta pergunta. Vou anotar as perguntas primeiro e depois adicion\xE1-las \xE0 base de conhecimento; voc\xEA pode clicar em &quot;deixar informa\xE7\xF5es de contato&quot; ou ligar diretamente para 400-1515-400 / enviar um e-mail para yulei010@163.com, e o departamento comercial lhe dar\xE1 uma resposta detalhada."
};