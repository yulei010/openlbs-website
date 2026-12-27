/* OpenLBS auto-service knowledge base. Update this file when new questions appear. */
window.OPENLBS_KB = {
  quick: [{
    id: "protocol",
    label: "Welche Protokolle werden unterst\xFCtzt?"
  }, {
    id: "deploy",
    label: "Kann es privat bereitgestellt werden?"
  }, {
    id: "monitor",
    label: "Echtzeit\xFCberwachung/Video"
  }, {
    id: "ptt",
    label: "Wie greife ich auf die Gegensprechanlage zu?"
  }, {
    id: "boundaries",
    label: "Wird einzelnes Beidou/FOTA unterst\xFCtzt?"
  }, {
    id: "tender",
    label: "Ausschreibungs-/Beschaffungsanforderungen"
  }, {
    id: "price",
    label: "Preis/Zusammenarbeit"
  }, {
    id: "demo",
    label: "Siehe Demoplattform"
  }, {
    id: "contact",
    label: "Hinterlassen Sie Kontaktinformationen"
  }],
  topics: [{
    id: "contact",
    patterns: ["K\xFCnstlich", "Kontaktinformationen", "Kontaktnummer", "Telefon", "Post", "WeChat-ID", "WeChat hinzuf\xFCgen", "WeChat-Kontakt", "Kundendienst", "\xDCberf\xFChrung ins Gesch\xE4ft", "kontaktieren Sie uns", "So erreichen Sie uns"],
    action: "form",
    answer: "Sie k\xF6nnen sich direkt an <a href='tel:4001515400'>400-1515-400</a> wenden oder eine E-Mail an <a href='mailto:yulei010@163.com'>yulei010@163.com</a> senden. Sie k\xF6nnen auch Ihren Titel und Ihre Kontaktinformationen hinterlassen. Ich werde diese aufzeichnen und an die Gesch\xE4ftsabteilung weiterleiten. Komplexe Sachverhalte werden in die manuelle Best\xE4tigung \xFCberf\xFChrt und wir geben keine Preis- oder Lieferzusagen f\xFCr uns ab."
  }, {
    id: "demo",
    patterns: ["Demo", "demo", "Erfahrung", "ausprobieren"],
    answer: "Demoplattform: <a href='https://voice.zwlbs.com:8433/' target='_blank' rel='noopener noreferrer'>voice.zwlbs.com:8433 \u2197</a> . Das Charakterdemonstrationskonto befindet sich im Bereich \u201EOnline Experience\u201C der offiziellen Website; Bitte geben Sie in der Demonstrationsumgebung keine realen Ger\xE4te, Fahrzeugverl\xE4ufe oder personenbezogenen Daten ein."
  }, {
    id: "tender",
    patterns: ["Zart", "zart", "Ausschreibungsdokument", "Beschaffungsanforderungen", "Beschaffungsank\xFCndigung", "Projektanforderungen", "rfp"],
    answer: "Auf der offiziellen Website finden Sie eine Beobachtung der Nachfrage nach \xF6ffentlichen Auftr\xE4gen. Sie k\xF6nnen sich zun\xE4chst die Ausschreibungsanforderungen verschiedener Branchen ansehen: <a href='/insights/index.html'>Beobachtung der Beschaffungsnachfrage</a> . Wenn Sie ein Projekt durchf\xFChren oder ein Angebot abgeben, senden Sie bitte die Beschaffungsanforderungen, das Terminalmodell/-protokoll, die Karte und die Bereitstellungsanforderungen an den Gesch\xE4ftsinhaber. Wir werden zun\xE4chst pr\xFCfen, welche direkt von der Basis verwaltet werden k\xF6nnen und welche Terminals/Software/Integrationspartner erfordern, bevor wir eine Schlussfolgerung ziehen."
  }, {
    id: "price",
    patterns: ["Preis", "Wie viel", "kosten", "Zitat", "MAUT", "Budget", "Ist es teuer?"],
    answer: "Der Preis wird anhand der Bereitstellungsmethode, der Terminalgr\xF6\xDFe, der Funktionsmodule und des Kooperationsmodells bewertet. Die offizielle Website ver\xF6ffentlicht keine festen Angebote. Wir unterst\xFCtzen private Bereitstellung, Quellcode-Lizenzierung, OEM-Kooperation, ma\xDFgeschneiderte Projektentwicklung sowie Software- und Hardware-Integration; Der konkrete Umfang und die Bedingungen unterliegen der Projektbewertung und -vereinbarung. Hinterlassen Sie Ihre Kontaktinformationen und lassen Sie das Unternehmen entsprechend Ihrem Szenario best\xE4tigen."
  }, {
    id: "modes",
    patterns: ["Quellcode", "oem", "zusammenarbeiten", "Schauspiel", "Kanal", "OEM", "Autorisieren"],
    answer: "Unterst\xFCtzt f\xFCnf Kooperationsmodelle: private Bereitstellung, Quellcode-Lizenzierung, OEM-Kooperation, Projektanpassungsentwicklung sowie Software- und Hardware-Integration. Autorisierungsumfang, Projektnummer, Weiterverteilung und Supportgrenzen unterliegen der Projektbewertung und -vereinbarung."
  }, {
    id: "boundaries",
    patterns: ["Shan Beidou", "Einzelmodus", "fota", "\xD6l abschneiden", "WeChat-Applet", "Miniprogramm", "Baidu-Karte", "Himmelskarte", "Tencent-Karte", "api", "Schnittstellendokumentation", "Lokalisierung", "webrtc", "Hot-Standby", "aktive Sicherheit", "Genehmigung", "ein Auto schicken", "Mehrere Karten", "Nahtloser Zugriff"],
    answer: "Diese F\xE4higkeiten k\xF6nnen nicht allein durch den Produktnamen best\xE4tigt werden: Einige h\xE4ngen vom Terminal/Protokoll, der Kartenlizenzierung, der Produktversion oder Drittpartnern ab. Elemente, die nicht \xF6ffentlich auf der offiziellen Website ver\xF6ffentlicht werden (z. B. Beidou, FOTA, WeChat-Miniprogramme, Baidu/Tiantu/Tencent-Karten, aktive Sicherheit, Lokalisierung, Standard-API, Telefonversand/WebRTC usw.), m\xFCssen projektweise \xFCberpr\xFCft werden. Bitte hinterlassen Sie Ihre Einkaufsanforderungen oder Terminalliste, und das Gesch\xE4ftstreffen wird Ihnen nach der Best\xE4tigung eine genaue Antwort geben."
  }, {
    id: "deploy",
    patterns: ["Privatisierung", "einsetzen", "Intranet", "lokal", "Maschinenraum", "Selbstgebaut", "Offline"],
    answer: "Unterst\xFCtzung. OpenLBS kann auf kundeneigenen Servern und Datenbanken bereitgestellt werden und unterst\xFCtzt physisch isolierte Intranets, lokale Kartenkacheln, Berechtigungen und Auditing; Die Daten verbleiben im eigenen Serverraum und in der Datenbank. Spezifische Serverkonfigurations- und Bereitstellungsbedingungen m\xFCssen projektweise \xFCberpr\xFCft werden. Siehe: <a href='/#deploy'>Privatisierte Bereitstellung</a> ."
  }, {
    id: "protocol",
    patterns: ["Protokoll", "Terminal", "318", "808", "1078", "Su Biao", "Ministeriumsstandard"],
    answer: "Ein Port kann auf 318 Protokolle zugreifen, darunter JT/T 808, JT/T 1078, Su-Standard usw. Die spezifische Terminalmarke, das Modell und das Protokoll m\xFCssen \xFCberpr\xFCft werden, und die Terminalliste kann an das Unternehmen gesendet werden. Schauen Sie sich an: <a href='/#details'>Segmentierungsfunktionen</a> ."
  }, {
    id: "monitor",
    patterns: ["Video", "Monitor", "Echtzeit", "28181", "Fahrzeug montiert", "Flugbahn"],
    answer: "Die Echtzeit-\xDCberwachungsplattform integriert Positionierung, Fahrzeugvideo, Tracks, Alarme und Arbeitsauftr\xE4ge in einem System. Es unterst\xFCtzt JT/T 1078 und GB/T 28181 und Fahrzeugvideoaufzeichnungen werden t\xE4glich \xFCberpr\xFCft. Ansicht: <a href='/solutions/monitor.html'>Echtzeit-\xDCberwachungsplattform</a> ."
  }, {
    id: "ptt",
    patterns: ["Gegensprechanlage", "ptt", "Terminplanung", "Cluster"],
    answer: "Auf vorhandene Walkie-Talkies kann durch \xC4ndern einer Datei zugegriffen werden, ohne dass das Ger\xE4t gewechselt werden muss; Sie unterst\xFCtzen erzwungenes Einf\xFCgen, \xDCberwachung, Sprachverwaltung, verschl\xFCsseltes Relay, KI-Rauschunterdr\xFCckung und Aufzeichnungsspuren. Schauen Sie sich an: <a href='/solutions/ptt.html'>Intercom-Plattform</a> ."
  }, {
    id: "industry",
    patterns: ["Gabelstapler", "offizielles Gesch\xE4ft", "Energie", "K\xFChlkette", "Baumaschinen", "Hygiene", "Bus", "Gefahrgut", "Forstwirtschaft"],
    answer: "Zu den Branchenl\xF6sungen geh\xF6ren Gabelstaplersicherheit, Dienstfahrzeuge, Intercom-Dispatching, Energiemanagement sowie K\xFChlkette, Baumaschinen, Sanit\xE4ranlagen, \xF6ffentliche Verkehrsmittel, Gefahrgut, Forstwirtschaft usw. Sie k\xF6nnen mir sagen, ob es sich um eine \u201EGabelstaplerplattform, Dienstfahrzeugplattform, Intercom-Plattform\u201C oder andere Szenarien handelt, und ich helfe Ihnen beim Umstieg auf die entsprechende L\xF6sung.<br> <a href='/solutions/forklift.html'>Gabelstaplerplattform</a> \xB7 <a href='/solutions/official.html'>Offizielle Fahrzeugplattform</a> \xB7 <a href='/solutions/ptt.html'>Intercom-Plattform</a> \xB7 <a href='/solutions/energy.html'>Energiemanagement</a>"
  }, {
    id: "identity",
    patterns: ["lbs", "gps", "Beidou", "Position", "Base"],
    answer: "OpenLBS ist eine LBS-Basis-, GPS-Basis- und Beidou-Basisplattform, die sich an Systemintegratoren, Terminalhersteller und Branchensoftwareanbieter richtet. Schauen wir uns zun\xE4chst Folgendes an: <a href='/insights/what-is-lbs-gps-beidou-base-platform.html'>Was ist die LBS/GPS/Beidou-Basis</a> ? Wenn Sie nach einer GPS-/Beidou-/Positions\xFCberwachungsplattform suchen, k\xF6nnen Sie mit <a href='/solutions/monitor.html'>der Echtzeit-\xDCberwachungsplattform</a> beginnen."
  }, {
    id: "ai",
    patterns: ["ai", "Agent", "agent", "deepseek", "KI"],
    answer: "Das System ist mit DeepSeek verbunden und umfasst 12 KI-Agenten, die Kundenservice, Auftragsversand, Diagnose, Wissen, Sicherheit und Analyse abdecken; Es unterst\xFCtzt Szenarien wie \u201EEine Bestellung in einem Satz erstellen\u201C. Die spezifische Modellbereitstellungsmethode und die verf\xFCgbaren Funktionen h\xE4ngen von der Projektversion ab."
  }],
  fallback: "Ich habe diese Frage noch nicht aufgenommen. Ich werde die Fragen zun\xE4chst aufschreiben und sie sp\xE4ter der Wissensdatenbank hinzuf\xFCgen. Sie k\xF6nnen auf \u201EKontaktinformationen hinterlassen\u201C klicken oder direkt 400-1515-400 anrufen oder eine E-Mail an yulei010@163.com senden, und die Gesch\xE4ftsabteilung wird Ihnen eine detaillierte Antwort geben."
};