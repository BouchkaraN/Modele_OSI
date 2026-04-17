import { useState } from "react";

const LAYERS = [
  {
    num: 7, emoji: "🌐", name: "Application", sub: "Ce que l'utilisateur voit",
    color: "#c084fc", bg: "rgba(192,132,252,0.12)",
    pdu: "Message",
    role: "C'est la porte d'entrée vers le réseau. Quand vous ouvrez un navigateur, envoyez un email ou téléchargez un fichier — c'est la couche Application qui parle en premier.",
    protocols: ["HTTP", "HTTPS", "FTP", "DNS", "DHCP", "SMTP", "SSH"],
    devices: ["Serveur web", "Navigateur", "Client email"],
    example: "Vous tapez google.com → le navigateur envoie une requête HTTP"
  },
  {
    num: 6, emoji: "🎨", name: "Présentation", sub: "Traduction & Chiffrement",
    color: "#818cf8", bg: "rgba(129,140,248,0.12)",
    pdu: "Message",
    role: "Elle traduit les données pour que les machines se comprennent, même si elles utilisent des formats différents. Elle chiffre aussi les données pour les sécuriser.",
    protocols: ["SSL/TLS", "JPEG", "MPEG", "ASCII", "Unicode", "Base64"],
    devices: ["Bibliothèques logicielles", "Modules de chiffrement"],
    example: "Le cadenas 🔒 dans votre navigateur = TLS à la couche 6"
  },
  {
    num: 5, emoji: "🤝", name: "Session", sub: "Ouverture & Fermeture de dialogue",
    color: "#06b6d4", bg: "rgba(6,182,212,0.12)",
    pdu: "Message",
    role: "Elle gère le dialogue entre deux machines : ouverture, synchronisation et fermeture propre d'une session de communication.",
    protocols: ["NetBIOS", "RPC", "SIP", "PPTP"],
    devices: ["Middleware", "Logiciels applicatifs"],
    example: "Login → session ouverte. Logout → session fermée proprement"
  },
  {
    num: 4, emoji: "🚚", name: "Transport", sub: "Découpage & Fiabilité",
    color: "#22c55e", bg: "rgba(34,197,94,0.12)",
    pdu: "Segment",
    role: "Elle découpe les données en segments et choisit comment les envoyer : TCP (fiable, accusés de réception) ou UDP (rapide, sans garantie). Elle utilise les ports pour distinguer les applications.",
    protocols: ["TCP (port 80, 443, 22)", "UDP (port 53, 67)"],
    devices: ["Pare-feu", "Load balancer"],
    example: "Télécharger un fichier → TCP | Regarder une vidéo → UDP"
  },
  {
    num: 3, emoji: "🗺️", name: "Réseau", sub: "Routage & Adresse IP",
    color: "#eab308", bg: "rgba(234,179,8,0.12)",
    pdu: "Paquet",
    role: "Elle s'occupe du chemin à prendre. Avec les adresses IP, elle indique aux routeurs comment acheminer un paquet d'une ville à une autre, d'un réseau à un autre.",
    protocols: ["IPv4", "IPv6", "ICMP", "ARP", "OSPF", "BGP"],
    devices: ["Routeur 🔀", "Switch de couche 3"],
    example: "ping 8.8.8.8 envoie un paquet ICMP via couche 3 jusqu'à Google"
  },
  {
    num: 2, emoji: "🔗", name: "Liaison de données", sub: "Trames & Adresse MAC",
    color: "#f97316", bg: "rgba(249,115,22,0.12)",
    pdu: "Trame",
    role: "Elle s'occupe de la livraison locale : entre deux équipements directement connectés. Elle utilise l'adresse MAC (gravée dans chaque carte réseau) pour identifier la machine sur le réseau local.",
    protocols: ["Ethernet 802.3", "Wi-Fi 802.11", "PPP", "VLAN 802.1Q"],
    devices: ["Switch 🔌", "Pont (bridge)", "Carte réseau (NIC)"],
    example: "Le switch lit l'adresse MAC pour savoir sur quel port envoyer la trame"
  },
  {
    num: 1, emoji: "⚡", name: "Physique", sub: "Bits & Signaux électriques",
    color: "#ef4444", bg: "rgba(239,68,68,0.12)",
    pdu: "Bit (0/1)",
    role: "Le niveau le plus bas. Elle transforme les données en signaux électriques, lumineux ou radio et les transmet sur le câble ou dans l'air. Elle ne comprend que des 0 et des 1.",
    protocols: ["100BASE-TX", "1000BASE-T", "Bluetooth", "DSL", "802.11ac"],
    devices: ["Hub 📡", "Répéteur", "Câble RJ-45", "Fibre optique"],
    example: "Le câble RJ-45 qui relie votre PC au switch opère à la couche 1"
  }
];

const EQUIP = [
  { layer: 7, color: "#c084fc", name: "Application", devices: "Serveur web, Proxy, Navigateur", protos: ["HTTP","HTTPS","DNS","FTP","SSH"], addr: "—" },
  { layer: 6, color: "#818cf8", name: "Présentation", devices: "Bibliothèques logicielles", protos: ["SSL/TLS","JPEG","ASCII"], addr: "—" },
  { layer: 5, color: "#06b6d4", name: "Session", devices: "Middleware, Logiciels", protos: ["NetBIOS","RPC","SIP"], addr: "—" },
  { layer: 4, color: "#22c55e", name: "Transport", devices: "Pare-feu, Load balancer", protos: ["TCP","UDP"], addr: "Port 0–65535" },
  { layer: 3, color: "#eab308", name: "Réseau", devices: "Routeur, Switch L3", protos: ["IP","ICMP","ARP","OSPF"], addr: "Adresse IP" },
  { layer: 2, color: "#f97316", name: "Liaison", devices: "Switch, Pont, NIC", protos: ["Ethernet","Wi-Fi","PPP"], addr: "Adresse MAC" },
  { layer: 1, color: "#ef4444", name: "Physique", devices: "Hub, Répéteur, Câbles", protos: ["100BASE-T","DSL"], addr: "Signal électrique" },
];

const ENCAP = [
  { label: "C7 App", color: "#c084fc", header: null, data: '📧 "GET /index.html HTTP/1.1"', pdu: "Message" },
  { label: "C4 TCP", color: "#22c55e", header: "PORT SRC:1234 | DST:80", data: "+ Message", pdu: "Segment" },
  { label: "C3 IP", color: "#eab308", header: "IP SRC:192.168.1.10 | DST:8.8.8.8", data: "+ Segment", pdu: "Paquet" },
  { label: "C2 ETH", color: "#f97316", header: "MAC SRC:AA:BB:CC | DST:DD:EE:FF", data: "+ Paquet + FCS", pdu: "Trame" },
  { label: "C1 PHY", color: "#ef4444", header: null, data: "01010101 10100001… (bits sur le câble)", pdu: "Bits 0/1" },
];

const QUIZ = [
  { q: "Quelle couche utilise les adresses MAC ?", opts: ["Couche 1 — Physique", "Couche 2 — Liaison", "Couche 3 — Réseau", "Couche 4 — Transport"], a: 1, e: "La couche 2 (Liaison) utilise les adresses MAC pour identifier les équipements sur un même réseau local." },
  { q: "Quel équipement opère à la couche 3 ?", opts: ["Hub", "Switch", "Routeur", "Répéteur"], a: 2, e: "Le routeur lit les adresses IP (couche 3) pour acheminer les paquets entre réseaux différents." },
  { q: "Quelle est l'unité de données (PDU) de la couche 4 ?", opts: ["Bit", "Trame", "Paquet", "Segment"], a: 3, e: "À la couche 4 (Transport), les données sont appelées Segments (TCP) ou Datagrammes (UDP)." },
  { q: "La commande ping utilise quel protocole ?", opts: ["TCP", "HTTP", "ICMP", "ARP"], a: 2, e: "ping utilise ICMP (Internet Control Message Protocol) qui appartient à la couche 3." },
  { q: "Quelle couche gère le chiffrement TLS/SSL ?", opts: ["Couche 4", "Couche 5", "Couche 6", "Couche 7"], a: 2, e: "SSL/TLS est à la couche 6 (Présentation) qui gère chiffrement, encodage et compression." },
  { q: "ARP traduit quoi en quoi ?", opts: ["MAC → IP", "IP → MAC", "URL → IP", "Port → IP"], a: 1, e: "ARP (Address Resolution Protocol) traduit une adresse IP connue en adresse MAC correspondante." },
  { q: "L'encapsulation se fait dans quel sens ?", opts: ["De 1 vers 7", "De 7 vers 1", "N'importe quel ordre", "Couche 4 en premier"], a: 1, e: "Émission : encapsulation de 7→1 (chaque couche ajoute son en-tête). Réception : décapsulation de 1→7." },
  { q: "DNS utilise quel protocole de transport ?", opts: ["TCP", "UDP", "HTTP", "FTP"], a: 1, e: "DNS utilise UDP (port 53) car les requêtes sont courtes — la rapidité prime sur la fiabilité." },
];

const MEMO = [
  { n: 7, word: "All", layer: "Application", color: "#c084fc" },
  { n: 6, word: "People", layer: "Présentation", color: "#818cf8" },
  { n: 5, word: "Seem", layer: "Session", color: "#06b6d4" },
  { n: 4, word: "To", layer: "Transport", color: "#22c55e" },
  { n: 3, word: "Need", layer: "Réseau", color: "#eab308" },
  { n: 2, word: "Data", layer: "Liaison", color: "#f97316" },
  { n: 1, word: "Processing", layer: "Physique", color: "#ef4444" },
];

const PLAN = [
  { n:"01", icon:"💡", title:"C'est quoi le modèle OSI ?", desc:"Définition, histoire, pourquoi on l'utilise + différence avec TCP/IP.", color:"#38bdf8", target:"intro" },
  { n:"02", icon:"📚", title:"Les 7 couches détaillées", desc:"Chaque couche expliquée simplement : rôle, PDU, protocoles, exemples concrets.", color:"#c084fc", target:"couches" },
  { n:"03", icon:"🔧", title:"Équipements par couche", desc:"Switch, routeur, hub… chaque équipement replacé dans le bon niveau OSI.", color:"#34d399", target:"equipements" },
  { n:"04", icon:"📋", title:"Protocoles classés", desc:"HTTP, TCP, IP, Ethernet, ARP — tous classés dans leur couche respective.", color:"#fbbf24", target:"protocoles" },
  { n:"05", icon:"⚖️", title:"TCP vs UDP", desc:"Fiabilité ou rapidité ? Comparaison des deux protocoles de transport.", color:"#f472b6", target:"tcpudp" },
  { n:"06", icon:"📦", title:"Encapsulation", desc:"Comment les données s'habillent couche par couche avant d'être envoyées.", color:"#ef4444", target:"encapsulation" },
  { n:"07", icon:"🧠", title:"Mémo & Synthèse", desc:"Astuce mémorisation + tableau de synthèse complet des 7 couches.", color:"#06b6d4", target:"memo" },
  { n:"08", icon:"⚡", title:"Quiz d'auto-évaluation", desc:"8 questions pour tester et valider vos connaissances.", color:"#eab308", target:"quiz" },
];

const SECTIONS = ["plan","couches","equipements","protocoles","tcpudp","encapsulation","memo","quiz"];

function Tag({ label, color }) {
  const cols = {
    purple: { bg: "rgba(192,132,252,.12)", c: "#c084fc", b: "rgba(192,132,252,.25)" },
    blue:   { bg: "rgba(56,189,248,.12)", c: "#38bdf8", b: "rgba(56,189,248,.25)" },
    green:  { bg: "rgba(34,197,94,.12)", c: "#22c55e", b: "rgba(34,197,94,.25)" },
    gold:   { bg: "rgba(234,179,8,.12)", c: "#eab308", b: "rgba(234,179,8,.25)" },
    orange: { bg: "rgba(249,115,22,.12)", c: "#f97316", b: "rgba(249,115,22,.25)" },
    red:    { bg: "rgba(239,68,68,.12)", c: "#ef4444", b: "rgba(239,68,68,.25)" },
    pink:   { bg: "rgba(244,114,182,.12)", c: "#f472b6", b: "rgba(244,114,182,.25)" },
    cyan:   { bg: "rgba(6,182,212,.12)", c: "#06b6d4", b: "rgba(6,182,212,.25)" },
  };
  const s = cols[color] || cols.blue;
  return (
    <span style={{ display:"inline-block", padding:"3px 9px", borderRadius:6, fontSize:11, fontFamily:"monospace", margin:2, background:s.bg, color:s.c, border:`1px solid ${s.b}` }}>
      {label}
    </span>
  );
}

export default function App() {
  const [activeLayer, setActiveLayer] = useState(null);
  const [activeSection, setActiveSection] = useState("plan");
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizPicked, setQuizPicked] = useState(null);
  const [quizDone, setQuizDone] = useState(false);

  const scrollTo = (id) => { setActiveSection(id); };

  const pickAnswer = (i) => {
    if (quizPicked !== null) return;
    setQuizPicked(i);
    if (i === QUIZ[quizIdx].a) setQuizScore(s => s + 1);
  };
  const nextQ = () => {
    if (quizIdx < QUIZ.length - 1) { setQuizIdx(q => q + 1); setQuizPicked(null); }
    else setQuizDone(true);
  };
  const restartQuiz = () => { setQuizIdx(0); setQuizScore(0); setQuizPicked(null); setQuizDone(false); };

  const S = {
    root: { fontFamily:"'DM Sans',system-ui,sans-serif", background:"#06080f", color:"#f1f5f9", minHeight:"100vh" },
    nav: { position:"sticky", top:0, zIndex:50, background:"rgba(6,8,15,0.95)", borderBottom:"1px solid #1f2937", display:"flex", alignItems:"center", justifyContent:"space-between", padding:"12px 24px", flexWrap:"wrap", gap:8 },
    navBrand: { fontFamily:"monospace", fontSize:13, color:"#38bdf8", fontWeight:700 },
    navBtn: (active) => ({ padding:"5px 12px", borderRadius:6, fontSize:11, fontWeight:600, cursor:"pointer", border:"none", background: active ? "#1f2937" : "transparent", color: active ? "#f1f5f9" : "#6b7280", transition:"all .2s" }),
    main: { maxWidth:1000, margin:"0 auto", padding:"0 20px 60px" },
    section: { paddingTop:48, paddingBottom:48, borderBottom:"1px solid #1f2937" },
    label: { display:"flex", alignItems:"center", gap:10, fontFamily:"monospace", fontSize:10, letterSpacing:3, color:"#38bdf8", textTransform:"uppercase", marginBottom:12 },
    h2: { fontFamily:"Georgia,serif", fontSize:"clamp(24px,4vw,38px)", fontWeight:800, marginBottom:8, lineHeight:1.2 },
    sub: { color:"#6b7280", fontSize:15, marginBottom:32, lineHeight:1.6 },
    card: { background:"#0d1117", border:"1px solid #1f2937", borderRadius:14, padding:"20px 22px" },
  };

  const tagColor = (proto) => {
    if (["HTTP","HTTPS","FTP","DNS","DHCP","SMTP","SSH","Telnet","SNMP","POP3","IMAP"].includes(proto)) return "purple";
    if (["TCP","UDP"].includes(proto)) return "green";
    if (["IP","IPv4","IPv6","ICMP","ARP","OSPF","BGP","RIP","NAT"].includes(proto)) return "gold";
    if (["Ethernet 802.3","Ethernet","Wi-Fi","Wi-Fi 802.11","PPP","VLAN 802.1Q"].includes(proto)) return "orange";
    if (["SSL/TLS","JPEG","ASCII","MPEG","Unicode","Base64"].includes(proto)) return "cyan";
    if (["NetBIOS","RPC","SIP","PPTP"].includes(proto)) return "blue";
    return "red";
  };

  return (
    <div style={S.root}>
      {/* NAV */}
      <nav style={S.nav}>
        <div style={S.navBrand}>OSI · TP-3</div>
        <div style={{ display:"flex", gap:4, flexWrap:"wrap" }}>
          {[["intro","💡 Intro"],["plan","🗺️ Plan"],["couches","📚 Couches"],["equipements","🔧 Équipements"],["protocoles","📋 Protocoles"],["tcpudp","⚖️ TCP/UDP"],["encapsulation","📦 Encapsulation"],["memo","🧠 Mémo"],["quiz","⚡ Quiz"]].map(([id,label]) => (
            <button key={id} style={S.navBtn(activeSection===id)} onClick={()=>scrollTo(id)}>{label}</button>
          ))}
        </div>
      </nav>

      <div style={S.main}>

        {/* HERO */}
        <div style={{ textAlign:"center", padding:"60px 20px 48px", borderBottom:"1px solid #1f2937" }}>
          <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:"rgba(56,189,248,.08)", border:"1px solid rgba(56,189,248,.2)", padding:"6px 16px", borderRadius:100, fontSize:12, fontFamily:"monospace", color:"#38bdf8", marginBottom:20 }}>
            📡 Atelier Pratique — Réseaux Informatiques
          </div>
          <h1 style={{ fontFamily:"Georgia,serif", fontSize:"clamp(36px,7vw,72px)", fontWeight:800, lineHeight:1.05, marginBottom:16 }}>
            Découverte du<br /><span style={{ color:"#38bdf8" }}>Modèle OSI</span>
          </h1>
          <p style={{ color:"#6b7280", fontSize:17, maxWidth:520, margin:"0 auto 36px", lineHeight:1.7 }}>
            Comment les données traversent 7 couches pour relier deux machines à l'autre bout du monde.
          </p>
          <div style={{ display:"flex", gap:32, justifyContent:"center", flexWrap:"wrap" }}>
            {[["7","Couches OSI","#38bdf8"],["1984","Créé par l'ISO","#c084fc"],["20+","Protocoles","#22c55e"],["2","Objectifs clés","#eab308"]].map(([n,l,c])=>(
              <div key={n} style={{ textAlign:"center" }}>
                <div style={{ fontSize:32, fontWeight:800, color:c, fontFamily:"Georgia,serif" }}>{n}</div>
                <div style={{ fontSize:11, color:"#6b7280", marginTop:2 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* INTRO */}
        <div id="intro" style={S.section}>
          <div style={S.label}><span style={{ width:20, height:1, background:"#38bdf8", display:"block" }}></span>00 — Introduction</div>
          <h2 style={S.h2}>C'est quoi le modèle OSI<br />et pourquoi on l'utilise ?</h2>

          {/* DÉFINITION */}
          <div style={{ background:"linear-gradient(135deg,rgba(56,189,248,.07),rgba(167,139,250,.07))", border:"1px solid rgba(56,189,248,.2)", borderRadius:16, padding:"28px 32px", marginBottom:24 }}>
            <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:16 }}>
              <div style={{ fontSize:28 }}>📖</div>
              <div style={{ fontSize:13, fontFamily:"monospace", color:"#38bdf8", letterSpacing:2, textTransform:"uppercase" }}>Définition</div>
            </div>
            <p style={{ fontSize:16, lineHeight:1.85, color:"#e2e8f0", marginBottom:16 }}>
              <strong style={{ color:"#38bdf8" }}>OSI</strong> signifie <strong style={{ color:"#f1f5f9" }}>Open Systems Interconnection</strong> — en français : <em style={{ color:"#94a3b8" }}>Interconnexion des Systèmes Ouverts</em>.
            </p>
            <p style={{ fontSize:15, lineHeight:1.85, color:"#94a3b8" }}>
              C'est un <strong style={{ color:"#f1f5f9" }}>modèle de référence</strong> créé par l'<strong style={{ color:"#f1f5f9" }}>ISO</strong> (Organisation internationale de normalisation) en <strong style={{ color:"#fbbf24" }}>1984</strong>. Il découpe la communication réseau en <strong style={{ color:"#38bdf8" }}>7 couches distinctes</strong>, chacune ayant un rôle précis et indépendant.
            </p>
          </div>

          {/* PROBLÈME → SOLUTION */}
          <div style={{ display:"grid", gridTemplateColumns:"1fr auto 1fr", gap:16, alignItems:"center", marginBottom:24 }}>
            <div style={{ background:"rgba(239,68,68,.08)", border:"1px solid rgba(239,68,68,.2)", borderRadius:14, padding:"24px 20px" }}>
              <div style={{ fontSize:28, marginBottom:12 }}>😤</div>
              <div style={{ fontSize:13, fontWeight:700, color:"#f87171", marginBottom:10, letterSpacing:1, textTransform:"uppercase" }}>Le problème avant 1984</div>
              <p style={{ fontSize:13, color:"#94a3b8", lineHeight:1.7 }}>
                Chaque fabricant (IBM, Cisco, HP…) créait ses propres protocoles. Un ordinateur IBM <strong style={{ color:"#f1f5f9" }}>ne pouvait pas communiquer</strong> avec un ordinateur HP. C'était le chaos total dans les réseaux d'entreprise.
              </p>
            </div>
            <div style={{ textAlign:"center", fontSize:28, color:"#6b7280" }}>→</div>
            <div style={{ background:"rgba(34,197,94,.08)", border:"1px solid rgba(34,197,94,.2)", borderRadius:14, padding:"24px 20px" }}>
              <div style={{ fontSize:28, marginBottom:12 }}>✅</div>
              <div style={{ fontSize:13, fontWeight:700, color:"#22c55e", marginBottom:10, letterSpacing:1, textTransform:"uppercase" }}>La solution OSI</div>
              <p style={{ fontSize:13, color:"#94a3b8", lineHeight:1.7 }}>
                L'ISO crée un <strong style={{ color:"#f1f5f9" }}>standard universel</strong> : 7 couches clairement définies. Désormais, n'importe quel équipement de n'importe quel fabricant peut communiquer — à condition de respecter ce modèle.
              </p>
            </div>
          </div>

          {/* POURQUOI ON L'ÉTUDIE */}
          <div style={{ ...S.card, marginBottom:24 }}>
            <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:20 }}>
              <div style={{ fontSize:24 }}>🎯</div>
              <div style={{ fontWeight:700, fontSize:16 }}>Pourquoi on l'étudie encore aujourd'hui ?</div>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))", gap:12 }}>
              {[
                { icon:"🔍", title:"Diagnostiquer les pannes", desc:"Identifier à quelle couche se situe un problème réseau (câble cassé ? mauvaise IP ? port bloqué ?)" },
                { icon:"🏗️", title:"Concevoir des réseaux", desc:"Choisir les bons équipements et protocoles en fonction du besoin à chaque couche." },
                { icon:"📚", title:"Langage commun", desc:"Tous les ingénieurs réseau dans le monde utilisent le même vocabulaire grâce à OSI." },
                { icon:"🔐", title:"Sécurité", desc:"Comprendre à quelle couche appliquer un pare-feu, du chiffrement, ou une détection d'intrusion." },
              ].map(c => (
                <div key={c.title} style={{ background:"rgba(255,255,255,.03)", border:"1px solid #1f2937", borderRadius:10, padding:"14px 16px" }}>
                  <div style={{ fontSize:22, marginBottom:8 }}>{c.icon}</div>
                  <div style={{ fontWeight:700, fontSize:13, marginBottom:6, color:"#f1f5f9" }}>{c.title}</div>
                  <div style={{ fontSize:12, color:"#6b7280", lineHeight:1.6 }}>{c.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* OSI VS TCP/IP */}
          <div style={{ ...S.card }}>
            <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:8 }}>
              <div style={{ fontSize:24 }}>⚖️</div>
              <div style={{ fontWeight:700, fontSize:16 }}>OSI vs TCP/IP — Quelle différence ?</div>
            </div>
            <p style={{ fontSize:13, color:"#94a3b8", lineHeight:1.7, marginBottom:20 }}>
              On entend souvent parler des deux. Voici la différence essentielle :
            </p>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:20 }}>
              <div style={{ background:"rgba(56,189,248,.07)", border:"1px solid rgba(56,189,248,.2)", borderRadius:12, padding:"20px" }}>
                <div style={{ fontWeight:800, fontSize:15, color:"#38bdf8", marginBottom:6 }}>📐 OSI — 7 couches</div>
                <div style={{ fontSize:12, color:"#94a3b8", lineHeight:1.75, marginBottom:12 }}>
                  Modèle <strong style={{ color:"#f1f5f9" }}>théorique de référence</strong>. Son rôle : expliquer, enseigner, conceptualiser comment la communication devrait fonctionner. Il n'est pas implémenté directement dans les produits.
                </div>
                <div style={{ fontSize:11, fontFamily:"monospace", color:"#6b7280" }}>
                  {["7 Application","6 Présentation","5 Session","4 Transport","3 Réseau","2 Liaison","1 Physique"].map((l,i)=>(
                    <div key={i} style={{ padding:"4px 8px", borderLeft:"2px solid #38bdf8", marginBottom:3, opacity: 1 - i*0.08 }}>{l}</div>
                  ))}
                </div>
              </div>
              <div style={{ background:"rgba(251,191,36,.07)", border:"1px solid rgba(251,191,36,.2)", borderRadius:12, padding:"20px" }}>
                <div style={{ fontWeight:800, fontSize:15, color:"#fbbf24", marginBottom:6 }}>⚙️ TCP/IP — 4 couches</div>
                <div style={{ fontSize:12, color:"#94a3b8", lineHeight:1.75, marginBottom:12 }}>
                  Modèle <strong style={{ color:"#f1f5f9" }}>pratique, réellement utilisé</strong> sur Internet. C'est lui qui fait tourner le web aujourd'hui. Il fusionne certaines couches OSI pour simplifier l'implémentation.
                </div>
                <div style={{ fontSize:11, fontFamily:"monospace", color:"#6b7280" }}>
                  {[
                    { tcpip:"Application", osi:"= OSI 7 + 6 + 5" },
                    { tcpip:"Transport", osi:"= OSI 4" },
                    { tcpip:"Internet", osi:"= OSI 3" },
                    { tcpip:"Accès réseau", osi:"= OSI 2 + 1" },
                  ].map((r,i)=>(
                    <div key={i} style={{ display:"flex", justifyContent:"space-between", padding:"4px 8px", borderLeft:"2px solid #fbbf24", marginBottom:3 }}>
                      <span style={{ color:"#fbbf24" }}>{r.tcpip}</span>
                      <span style={{ color:"#6b7280", fontSize:10 }}>{r.osi}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div style={{ background:"rgba(255,255,255,.04)", border:"1px solid #1f2937", borderRadius:10, padding:"14px 18px", fontSize:13, color:"#94a3b8", lineHeight:1.7 }}>
              💡 <strong style={{ color:"#f1f5f9" }}>Résumé simple :</strong> OSI est le <em>plan d'architecte</em> — il explique comment ça devrait marcher. TCP/IP est la <em>construction réelle</em> — c'est ce qui tourne vraiment sur votre réseau. On étudie OSI pour comprendre, et on utilise TCP/IP en pratique.
            </div>
          </div>
        </div>

        {/* PLAN */}
        <div id="plan" style={S.section}>
          <div style={S.label}><span style={{ width:20, height:1, background:"#38bdf8", display:"block" }}></span>01 — Plan</div>
          <h2 style={S.h2}>Ce que nous allons<br />explorer ensemble</h2>
          <p style={S.sub}>8 parties progressives pour comprendre le modèle OSI de A à Z</p>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))", gap:14 }}>
            {PLAN.map(p => (
              <div key={p.n} onClick={()=>scrollTo(p.target)}
                style={{ ...S.card, cursor:"pointer", position:"relative", overflow:"hidden", transition:"all .25s" }}
                onMouseEnter={e=>{e.currentTarget.style.borderColor=p.color; e.currentTarget.style.transform="translateY(-3px)";}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor="#1f2937"; e.currentTarget.style.transform="translateY(0)";}}>
                <div style={{ position:"absolute", bottom:0, left:0, right:0, height:2, background:p.color }}></div>
                <div style={{ fontFamily:"monospace", fontSize:10, color:"#6b7280", marginBottom:8 }}>{p.n}</div>
                <div style={{ fontSize:24, marginBottom:8 }}>{p.icon}</div>
                <div style={{ fontWeight:700, fontSize:14, marginBottom:6 }}>{p.title}</div>
                <div style={{ fontSize:12, color:"#6b7280", lineHeight:1.55 }}>{p.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* COUCHES */}
        <div id="couches" style={S.section}>
          <div style={S.label}><span style={{ width:20, height:1, background:"#38bdf8", display:"block" }}></span>01 — Les 7 couches</div>
          <h2 style={S.h2}>Chaque couche expliquée<br />simplement</h2>
          <p style={S.sub}>💡 Cliquez sur une couche pour voir son rôle, ses protocoles et un exemple concret</p>
          <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
            {LAYERS.map(l => (
              <div key={l.num}
                onClick={() => setActiveLayer(activeLayer === l.num ? null : l.num)}
                style={{ background: activeLayer===l.num ? "#111827" : "#0d1117", border:"1px solid #1f2937", borderLeft:`4px solid ${l.color}`, borderRadius:12, padding:"16px 20px", cursor:"pointer", transition:"all .25s" }}
                onMouseEnter={e=>{ if(activeLayer!==l.num) e.currentTarget.style.background="#111827"; }}
                onMouseLeave={e=>{ if(activeLayer!==l.num) e.currentTarget.style.background="#0d1117"; }}>
                <div style={{ display:"flex", alignItems:"center", gap:16, flexWrap:"wrap" }}>
                  <div style={{ width:42, height:42, borderRadius:10, background:l.color, display:"flex", alignItems:"center", justifyContent:"center", fontSize:17, fontWeight:800, color:"#06080f", fontFamily:"monospace", flexShrink:0 }}>{l.num}</div>
                  <div style={{ flex:1, minWidth:160 }}>
                    <div style={{ fontWeight:700, fontSize:16 }}>{l.emoji} {l.name}</div>
                    <div style={{ fontSize:11, color:"#6b7280", marginTop:2 }}>{l.sub}</div>
                  </div>
                  <div style={{ display:"flex", gap:4, flexWrap:"wrap", flex:2 }}>
                    {l.protocols.slice(0,4).map(p => <Tag key={p} label={p} color={tagColor(p)} />)}
                  </div>
                  <div style={{ fontFamily:"monospace", fontSize:12, color:l.color, fontWeight:700, textAlign:"right", minWidth:70 }}>{l.pdu}</div>
                  <div style={{ color:"#6b7280", fontSize:16, transform: activeLayer===l.num ? "rotate(180deg)" : "rotate(0)", transition:".3s" }}>▼</div>
                </div>
                {activeLayer === l.num && (
                  <div style={{ marginTop:16, paddingTop:16, borderTop:"1px solid #1f2937" }}>
                    <p style={{ fontSize:14, color:"#94a3b8", lineHeight:1.75, marginBottom:16 }}>{l.role}</p>
                    <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))", gap:12 }}>
                      <div style={{ background:"rgba(0,0,0,.3)", border:"1px solid #1f2937", borderRadius:10, padding:"12px 14px" }}>
                        <div style={{ fontSize:10, letterSpacing:2, textTransform:"uppercase", color:"#38bdf8", marginBottom:8 }}>Protocoles</div>
                        <div>{l.protocols.map(p => <Tag key={p} label={p} color={tagColor(p)} />)}</div>
                      </div>
                      <div style={{ background:"rgba(0,0,0,.3)", border:"1px solid #1f2937", borderRadius:10, padding:"12px 14px" }}>
                        <div style={{ fontSize:10, letterSpacing:2, textTransform:"uppercase", color:"#38bdf8", marginBottom:8 }}>Équipements</div>
                        <div style={{ fontSize:13, color:"#94a3b8", lineHeight:1.6 }}>{l.devices.join(" · ")}</div>
                      </div>
                      <div style={{ background:"rgba(0,0,0,.3)", border:"1px solid #1f2937", borderRadius:10, padding:"12px 14px" }}>
                        <div style={{ fontSize:10, letterSpacing:2, textTransform:"uppercase", color:"#38bdf8", marginBottom:8 }}>Exemple concret</div>
                        <div style={{ fontSize:13, color:"#94a3b8", lineHeight:1.6 }}>{l.example}</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ÉQUIPEMENTS */}
        <div id="equipements" style={S.section}>
          <div style={S.label}><span style={{ width:20, height:1, background:"#38bdf8", display:"block" }}></span>02 — Équipements</div>
          <h2 style={S.h2}>Quel équipement<br />à quelle couche ?</h2>
          <p style={S.sub}>Chaque équipement réseau a son niveau dans le modèle OSI</p>
          <div style={{ overflowX:"auto" }}>
            <table style={{ width:"100%", borderCollapse:"collapse", fontSize:14 }}>
              <thead>
                <tr style={{ borderBottom:"2px solid #1f2937" }}>
                  {["Couche","Équipements","Protocoles","Adresse"].map(h=>(
                    <th key={h} style={{ padding:"10px 14px", textAlign:"left", fontSize:10, letterSpacing:2, textTransform:"uppercase", color:"#6b7280", fontWeight:600 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {EQUIP.map(r => (
                  <tr key={r.layer} style={{ borderBottom:"1px solid rgba(31,41,55,.5)" }}>
                    <td style={{ padding:"12px 14px" }}>
                      <span style={{ display:"inline-block", width:8, height:8, borderRadius:"50%", background:r.color, marginRight:8 }}></span>
                      <strong style={{ color:r.color }}>C{r.layer} — {r.name}</strong>
                    </td>
                    <td style={{ padding:"12px 14px", color:"#94a3b8", fontSize:13 }}>{r.devices}</td>
                    <td style={{ padding:"12px 14px" }}>{r.protos.map(p=><Tag key={p} label={p} color={tagColor(p)} />)}</td>
                    <td style={{ padding:"12px 14px", fontFamily:"monospace", fontSize:12, color:"#6b7280" }}>{r.addr}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* PROTOCOLES */}
        <div id="protocoles" style={S.section}>
          <div style={S.label}><span style={{ width:20, height:1, background:"#38bdf8", display:"block" }}></span>03 — Protocoles</div>
          <h2 style={S.h2}>Tous les protocoles<br />classés par couche</h2>
          <p style={S.sub}>Chaque protocole appartient à une couche précise et a un rôle spécifique</p>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))", gap:14 }}>
            {LAYERS.map(l => (
              <div key={l.num} style={{ ...S.card, borderTop:`3px solid ${l.color}`, transition:"all .25s" }}
                onMouseEnter={e=>{e.currentTarget.style.borderColor=l.color;e.currentTarget.style.transform="translateY(-3px)";}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor=l.color;e.currentTarget.style.transform="translateY(0)";}}>
                <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:16 }}>
                  <div style={{ width:36, height:36, borderRadius:8, background:l.color, display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, fontWeight:800, color:"#06080f", fontFamily:"monospace", flexShrink:0 }}>{l.num}</div>
                  <div>
                    <div style={{ fontWeight:700, fontSize:15 }}>{l.name}</div>
                    <div style={{ fontSize:11, color:"#6b7280" }}>{l.sub}</div>
                  </div>
                </div>
                <div>{l.protocols.map(p=><Tag key={p} label={p} color={tagColor(p)} />)}</div>
              </div>
            ))}
          </div>
        </div>

        {/* TCP vs UDP */}
        <div id="tcpudp" style={S.section}>
          <div style={S.label}><span style={{ width:20, height:1, background:"#38bdf8", display:"block" }}></span>04 — Couche Transport</div>
          <h2 style={S.h2}>TCP vs UDP</h2>
          <p style={S.sub}>Deux approches opposées à la couche 4 — fiabilité ou rapidité ?</p>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))", gap:20, maxWidth:740, margin:"0 auto" }}>
            {[
              { name:"TCP", icon:"🔒", color:"#38bdf8", sub:"Transmission Control Protocol", rows:[["Type","Orienté connexion"],["Fiabilité","✅ Garantie (ACK)"],["Ordre","✅ Garanti"],["Contrôle flux","✅ Oui"],["Vitesse","⚡ Modérée"],["Usage","HTTP · HTTPS · FTP · SSH"]] },
              { name:"UDP", icon:"⚡", color:"#f472b6", sub:"User Datagram Protocol", rows:[["Type","Sans connexion"],["Fiabilité","❌ Non garantie"],["Ordre","❌ Non garanti"],["Contrôle flux","❌ Non"],["Vitesse","🚀 Très rapide"],["Usage","DNS · Streaming · VoIP · Jeux"]] }
            ].map(p => (
              <div key={p.name} style={{ ...S.card, borderColor:`rgba(${p.color==='#38bdf8'?'56,189,248':'244,114,182'},.3)` }}>
                <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:20 }}>
                  <div style={{ fontSize:28 }}>{p.icon}</div>
                  <div>
                    <div style={{ fontSize:22, fontWeight:800, color:p.color }}>{p.name}</div>
                    <div style={{ fontSize:11, color:"#6b7280" }}>{p.sub}</div>
                  </div>
                </div>
                {p.rows.map(([k,v])=>(
                  <div key={k} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"9px 0", borderBottom:"1px solid rgba(31,41,55,.5)", fontSize:13 }}>
                    <span style={{ color:"#6b7280" }}>{k}</span>
                    <span style={{ fontWeight:600 }}>{v}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div style={{ ...S.card, maxWidth:700, margin:"20px auto 0", fontSize:14, color:"#94a3b8", lineHeight:1.7 }}>
            💡 <strong style={{ color:"#f1f5f9" }}>Analogie :</strong> TCP = colis avec accusé de réception (vous êtes sûr qu'il est arrivé). UDP = tract jeté dans la rue (rapide, mais sans confirmation de réception).
          </div>
        </div>

        {/* ENCAPSULATION */}
        <div id="encapsulation" style={S.section}>
          <div style={S.label}><span style={{ width:20, height:1, background:"#38bdf8", display:"block" }}></span>05 — Encapsulation</div>
          <h2 style={S.h2}>Comment les données<br />s'habillent couche par couche</h2>
          <p style={S.sub}>À l'<strong style={{ color:"#f1f5f9" }}>émission</strong>, chaque couche ajoute un en-tête. À la <strong style={{ color:"#f1f5f9" }}>réception</strong>, chaque couche le retire — c'est la décapsulation.</p>
          <div style={{ maxWidth:760, margin:"0 auto" }}>
            <div style={{ textAlign:"center", fontFamily:"monospace", fontSize:11, color:"#6b7280", marginBottom:16, letterSpacing:2 }}>↓ ÉMISSION — Couche 7 → Couche 1</div>
            {ENCAP.map((e, i) => (
              <div key={i} style={{ display:"flex", alignItems:"stretch", marginBottom:6 }}>
                <div style={{ width:110, flexShrink:0, display:"flex", alignItems:"center", justifyContent:"center", background:`rgba(0,0,0,.3)`, border:`1px solid rgba(${e.color==='#c084fc'?'192,132,252':e.color==='#22c55e'?'34,197,94':e.color==='#eab308'?'234,179,8':e.color==='#f97316'?'249,115,22':'239,68,68'},.25)`, borderRadius:"8px 0 0 8px", padding:"10px 8px", textAlign:"center", fontFamily:"monospace", fontSize:10, fontWeight:700, color:e.color }}>
                  {e.label}
                </div>
                <div style={{ flex:1, padding:"10px 14px", fontSize:12, color:"#94a3b8", border:"1px solid #1f2937", borderLeft:"none", borderRadius:"0 8px 8px 0", display:"flex", alignItems:"center", gap:8, flexWrap:"wrap" }}>
                  {e.header && <span style={{ background:`rgba(0,0,0,.4)`, border:`1px solid ${e.color}40`, borderRadius:6, padding:"3px 8px", fontFamily:"monospace", fontSize:11, color:e.color, fontWeight:700 }}>{e.header}</span>}
                  <span style={{ padding:"3px 8px", borderRadius:6, background:"rgba(255,255,255,.04)", border:"1px solid #1f2937", fontSize:11 }}>{e.data}</span>
                </div>
                <div style={{ width:70, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"monospace", fontSize:10, color:e.color, fontWeight:700, paddingLeft:10, flexShrink:0 }}>{e.pdu}</div>
              </div>
            ))}
            <div style={{ textAlign:"center", color:"#6b7280", fontSize:18, margin:"12px 0 4px" }}>↑ ↑ ↑</div>
            <div style={{ textAlign:"center", fontFamily:"monospace", fontSize:11, color:"#6b7280", letterSpacing:2 }}>RÉCEPTION — Décapsulation Couche 1 → Couche 7</div>
          </div>
        </div>

        {/* MÉMO */}
        <div id="memo" style={S.section}>
          <div style={S.label}><span style={{ width:20, height:1, background:"#38bdf8", display:"block" }}></span>06 — Mémo & Synthèse</div>
          <h2 style={S.h2}>Retenir les 7 couches<br />en 7 mots</h2>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(7,1fr)", gap:8, marginBottom:40 }}>
            {MEMO.map(m => (
              <div key={m.n} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:8, background:"#0d1117", border:"1px solid #1f2937", borderTop:`3px solid ${m.color}`, borderRadius:10, padding:"16px 8px", transition:"all .2s", cursor:"default" }}
                onMouseEnter={e=>e.currentTarget.style.transform="translateY(-4px)"}
                onMouseLeave={e=>e.currentTarget.style.transform="translateY(0)"}>
                <div style={{ width:26, height:26, borderRadius:6, background:m.color, color:"#06080f", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"monospace", fontSize:12, fontWeight:700 }}>{m.n}</div>
                <div style={{ fontSize:14, fontWeight:800, color:m.color, textAlign:"center" }}>{m.word}</div>
                <div style={{ fontSize:9, color:"#6b7280", textAlign:"center", lineHeight:1.4 }}>{m.layer}</div>
              </div>
            ))}
          </div>
          <div style={{ overflowX:"auto", background:"#0d1117", border:"1px solid #1f2937", borderRadius:14 }}>
            <table style={{ width:"100%", borderCollapse:"collapse", fontSize:13 }}>
              <thead>
                <tr style={{ borderBottom:"2px solid #1f2937" }}>
                  {["N°","Couche","PDU","Adresse","Protocoles","Équipements"].map(h=>(
                    <th key={h} style={{ padding:"10px 14px", textAlign:"left", fontSize:10, letterSpacing:2, textTransform:"uppercase", color:"#6b7280" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {EQUIP.map(r=>(
                  <tr key={r.layer} style={{ borderBottom:"1px solid rgba(31,41,55,.5)" }}>
                    <td style={{ padding:"11px 14px", fontWeight:800, color:r.color, fontFamily:"monospace" }}>{r.layer}</td>
                    <td style={{ padding:"11px 14px", fontWeight:600 }}>{r.name}</td>
                    <td style={{ padding:"11px 14px", fontFamily:"monospace", fontSize:11, color:r.color }}>{["Message","Message","Message","Segment","Paquet","Trame","Bit"][7-r.layer]}</td>
                    <td style={{ padding:"11px 14px", fontFamily:"monospace", fontSize:11, color:"#6b7280" }}>{r.addr}</td>
                    <td style={{ padding:"11px 14px" }}>{r.protos.map(p=><Tag key={p} label={p} color={tagColor(p)} />)}</td>
                    <td style={{ padding:"11px 14px", color:"#94a3b8", fontSize:12 }}>{r.devices}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* QUIZ */}
        <div id="quiz" style={S.section}>
          <div style={S.label}><span style={{ width:20, height:1, background:"#38bdf8", display:"block" }}></span>07 — Quiz</div>
          <h2 style={S.h2}>Testez vos<br />connaissances ⚡</h2>
          <div style={{ maxWidth:660, margin:"0 auto" }}>
            {quizDone ? (
              <div style={{ ...S.card, textAlign:"center", padding:40 }}>
                <div style={{ fontSize:60, marginBottom:16 }}>{quizScore >= 7 ? "🏆" : quizScore >= 5 ? "👍" : "📚"}</div>
                <h3 style={{ fontSize:28, fontWeight:800, marginBottom:8 }}>Score : {quizScore} / {QUIZ.length}</h3>
                <p style={{ color:"#6b7280", fontSize:15, marginBottom:24 }}>
                  {quizScore >= 7 ? "Excellent ! Vous maîtrisez le modèle OSI." : quizScore >= 5 ? "Bien ! Quelques couches à revoir." : "Continuez à étudier — vous y arriverez !"}
                </p>
                <button onClick={restartQuiz} style={{ background:"#38bdf8", color:"#06080f", border:"none", borderRadius:10, padding:"12px 28px", fontSize:14, fontWeight:700, cursor:"pointer" }}>Recommencer</button>
              </div>
            ) : (
              <div style={S.card}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
                  <span style={{ fontFamily:"monospace", fontSize:11, color:"#6b7280" }}>Q {quizIdx+1}/{QUIZ.length}</span>
                  <div style={{ flex:1, height:4, background:"#1f2937", borderRadius:2, margin:"0 16px" }}>
                    <div style={{ width:`${((quizIdx+1)/QUIZ.length)*100}%`, height:"100%", background:"#38bdf8", borderRadius:2, transition:"width .4s" }}></div>
                  </div>
                  <span style={{ fontFamily:"monospace", fontSize:11, color:"#6b7280" }}>Score: {quizScore}</span>
                </div>
                <div style={{ fontSize:18, fontWeight:700, marginBottom:24, lineHeight:1.5 }}>{QUIZ[quizIdx].q}</div>
                <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                  {QUIZ[quizIdx].opts.map((opt, i) => {
                    let bg = "rgba(255,255,255,.03)", border = "#1f2937", color = "#f1f5f9";
                    if (quizPicked !== null) {
                      if (i === QUIZ[quizIdx].a) { bg = "rgba(34,197,94,.08)"; border = "#22c55e"; color = "#22c55e"; }
                      else if (i === quizPicked && i !== QUIZ[quizIdx].a) { bg = "rgba(239,68,68,.08)"; border = "#ef4444"; color = "#f87171"; }
                    }
                    return (
                      <div key={i} onClick={() => pickAnswer(i)}
                        style={{ display:"flex", alignItems:"center", gap:14, background:bg, border:`1px solid ${border}`, borderRadius:10, padding:"13px 18px", cursor: quizPicked!==null?"default":"pointer", color, transition:"all .2s" }}
                        onMouseEnter={e=>{ if(quizPicked===null) e.currentTarget.style.borderColor="#38bdf8"; }}
                        onMouseLeave={e=>{ if(quizPicked===null) e.currentTarget.style.borderColor="#1f2937"; }}>
                        <div style={{ width:28, height:28, borderRadius:7, background:"#1f2937", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"monospace", fontSize:12, flexShrink:0 }}>
                          {["A","B","C","D"][i]}
                        </div>
                        {opt}
                      </div>
                    );
                  })}
                </div>
                {quizPicked !== null && (
                  <div style={{ marginTop:20, padding:"13px 16px", borderRadius:10, fontSize:13, lineHeight:1.6, background: quizPicked===QUIZ[quizIdx].a ? "rgba(34,197,94,.08)" : "rgba(239,68,68,.08)", border:`1px solid ${quizPicked===QUIZ[quizIdx].a?"rgba(34,197,94,.3)":"rgba(239,68,68,.3)"}`, color: quizPicked===QUIZ[quizIdx].a ? "#22c55e" : "#f87171" }}>
                    {quizPicked===QUIZ[quizIdx].a ? "✅ Correct ! " : "❌ Incorrect. "}{QUIZ[quizIdx].e}
                  </div>
                )}
                {quizPicked !== null && (
                  <div style={{ display:"flex", justifyContent:"flex-end", marginTop:20 }}>
                    <button onClick={nextQ} style={{ background:"#38bdf8", color:"#06080f", border:"none", borderRadius:10, padding:"11px 24px", fontSize:14, fontWeight:700, cursor:"pointer" }}>
                      {quizIdx < QUIZ.length-1 ? "Suivant →" : "Voir mon score"}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}