const i18n = {
  es: {
    nav_home: "Inicio",
    nav_services: "Competencias",
    nav_projects: "Proyectos",
    nav_about: "Perfil",
    nav_contact: "Contacto",
    nav_cta: "Hablemos",
    hero_eyebrow: "ARQUITECTURA TI • SRE/DEVOPS • IA & AUTOMATIZACIÓN",
    hero_t1: "Infraestructura.",
    hero_t2: "Automatización.",
    hero_t3: "Crecimiento Digital.",
    hero_sub: "Ingeniero en Informática y Arquitecto de Soluciones TI con más de 26 años de trayectoria internacional diseñando, asegurando y escalando infraestructuras críticas y Agentes de IA autónomos (n8n).",
    hero_btn_start: "Contactar",
    hero_btn_work: "Ver Portafolio",
    hero_trust_title: "99.9% Disponibilidad 24/7",
    hero_trust_sub: "Operaciones internacionales para Europa y LATAM",
    float_bottom_sub: "Resolución de incidentes",
    strip_label: "Tecnologías, certificaciones y ecosistemas clave",
    services_eyebrow: "COMPETENCIAS CLAVE",
    services_title: "Todo lo que Necesitas para Infraestructura & IA",
    services_sub: "Desde arquitectura Cloud y ciberseguridad perimetral hasta orquestación multi-agente con LLMs y desarrollo Full-Stack.",
    projects_eyebrow: "PORTAFOLIO SELECCIONADO",
    projects_title: "Proyectos Recientes",
    filter_all: "Todos",
    view_all_gh: "Ver todos en GitHub",
    kpi_years: "Años de Trayectoria",
    kpi_uptime: "Disponibilidad 24/7",
    kpi_mttr: "Reducción de MTTR",
    kpi_auto: "Menos Carga Manual",
    about_eyebrow: "PERFIL PROFESIONAL",
    about_title: "Ingeniero & Arquitecto Construyendo Soluciones Críticas",
    about_p1: "Ingeniero en Informática y Arquitecto de Soluciones TI con más de 26 años de trayectoria internacional diseñando, asegurando, automatizando y escalando infraestructuras críticas, redes corporativas, plataformas Cloud/Híbridas y sistemas empresariales.",
    about_p2: "Especialista en Inteligencia Artificial aplicada, orquestación de Agentes IA autónomos (n8n), contenedores (Docker, Kubernetes), ingeniería de confiabilidad (SRE/DevOps) y desarrollo Full Stack. Historial comprobado sosteniendo disponibilidades superiores al 99.9% en operaciones 24/7 para Europa y liderando proyectos tecnológicos estratégicos.",
    about_btn: "Ver Perfil en LinkedIn",
    cta_title: "Construyamos Algo Extraordinario Juntos",
    cta_sub: "¿Tienes un proyecto en mente en infraestructura Cloud, SRE, ciberseguridad o automatización con IA? Conversemos hoy.",
    btn_contact_email: "Contactos",
    btn_contact_call: "Llamadas",
  },
  en: {
    nav_home: "Home",
    nav_services: "Expertise",
    nav_projects: "Projects",
    nav_about: "Profile",
    nav_contact: "Contact",
    nav_cta: "Let's Talk",
    hero_eyebrow: "IT ARCHITECTURE • SRE/DEVOPS • AI & AUTOMATION",
    hero_t1: "Infrastructure.",
    hero_t2: "Automation.",
    hero_t3: "Digital Growth.",
    hero_sub: "Computer Engineer and IT Solutions Architect with 26+ years of international experience designing, securing, and scaling critical infrastructure and autonomous AI Agents (n8n).",
    hero_btn_start: "Get in Touch",
    hero_btn_work: "View Portfolio",
    hero_trust_title: "99.9% Uptime 24/7",
    hero_trust_sub: "International operations across Europe and LATAM",
    float_bottom_sub: "Incident resolution",
    strip_label: "Key technologies, certifications, and ecosystems",
    services_eyebrow: "CORE COMPETENCIES",
    services_title: "Everything You Need for Infrastructure & AI",
    services_sub: "From Cloud architecture and perimeter cybersecurity to multi-agent LLM orchestration and Full-Stack development.",
    projects_eyebrow: "SELECTED WORK",
    projects_title: "My Recent Projects",
    filter_all: "All",
    view_all_gh: "View all on GitHub",
    kpi_years: "Years of Experience",
    kpi_uptime: "24/7 Availability",
    kpi_mttr: "MTTR Reduction",
    kpi_auto: "Less Manual Workload",
    about_eyebrow: "PROFESSIONAL PROFILE",
    about_title: "Engineer & Architect Building Critical Solutions",
    about_p1: "Computer Engineer and IT Solutions Architect with over 26 years of international experience designing, securing, automating, and scaling critical infrastructure, corporate networks, Cloud/Hybrid platforms, and enterprise systems.",
    about_p2: "Specialist in applied Artificial Intelligence, autonomous AI Agent orchestration (n8n), containers (Docker, Kubernetes), Site Reliability Engineering (SRE/DevOps), and Full Stack development. Proven track record maintaining >99.9% availability in 24/7 European operations and leading strategic technology projects.",
    about_btn: "View LinkedIn Profile",
    cta_title: "Let's Build Something Amazing Together",
    cta_sub: "Have a project in mind involving Cloud infrastructure, SRE, cybersecurity, or AI automation? Let's turn your ideas into reality.",
    btn_contact_email: "Contact",
    btn_contact_call: "Call",
  }
};

const competencies = [
  {
    icon: "bi-robot",
    bg: "bg-emerald-soft text-teal",
    title_es: "IA & Automatización",
    title_en: "AI & Automation",
    desc_es: "Agentes IA autónomos, orquestación multi-agente con n8n, LLMs (OpenAI, Gemini, Claude, locales) y flujos RPA/IA.",
    desc_en: "Autonomous AI agents, multi-agent n8n orchestration, LLMs (OpenAI, Gemini, Claude, local), and RPA/AI workflows."
  },
{
  icon: "bi-cloud-check",
  bg: "bg-peach-soft text-danger",
  title_es: "Cloud, K8s & DevOps",
  title_en: "Cloud, K8s & DevOps",
  desc_es: "AWS, GCP, arquitecturas híbridas, Docker, Kubernetes (EKS/GKE), Terraform, CI/CD, HA y Disaster Recovery.",
  desc_en: "AWS, GCP, hybrid architectures, Docker, Kubernetes (EKS/GKE), Terraform, CI/CD, HA, and Disaster Recovery."
},
{
  icon: "bi-shield-lock",
  bg: "bg-purple-soft text-primary",
  title_es: "Redes & Ciberseguridad",
  title_en: "Networking & Security",
  desc_es: "Redes LAN/MAN/WAN 24/7, BGP, OSPF, MPLS, VPNs, Pentesting, Check Point (CCSE/CCSA) y Cisco (CCNA).",
  desc_en: "24/7 LAN/MAN/WAN networks, BGP, OSPF, MPLS, VPNs, Pentesting, Check Point (CCSE/CCSA), and Cisco (CCNA)."
},
{
  icon: "bi-code-slash",
  bg: "bg-blue-soft text-info",
  title_es: "Full-Stack & Sistemas",
  title_en: "Full-Stack & Systems",
  desc_es: "Python, Bash, JS/TS, PHP, Java, Delphi, C, Angular, Bootstrap, Android, SQL avanzado e integración IoT/Edge.",
  desc_en: "Python, Bash, JS/TS, PHP, Java, Delphi, C, Angular, Bootstrap, Android, advanced SQL, and IoT/Edge integration."
}
];

const detailedStacks = [
  {
    title_es: "Sistemas Operativos & Servidores",
    title_en: "OS, Virtualization & Servers",
    items: ["Linux (Debian/Ubuntu/RHEL)", "Windows Server", "Nginx Reverse Proxy", "Active Directory", "Zentyal", "Hardening"]
  },
{
  title_es: "Observabilidad & SRE",
  title_en: "Observability & SRE",
  items: ["Grafana", "Prometheus", "ELK Stack", "Splunk", "SolarWinds", "Zabbix", "Nagios", "LogicMonitor", "RCA / Runbooks", "SLAs"]
},
{
  title_es: "Bases de Datos, IoT & Gestión",
  title_en: "Databases, IoT & Management",
  items: ["PostgreSQL", "MySQL/MariaDB", "SQL Server", "Arduino / ESP32", "Raspberry Pi / RFID", "Jira / Confluence"]
},
{
  title_es: "Scripting y Automatización",
  title_en: "Scripting & Automation",
  items: ["Python", "Bash", "PowerShell"]
},
{
  title_es: "Networking & Telecomunicaciones",
  title_en: "Networking",
  items: ["TCP/IP", "UDP", "BGP", "OSPF", "MPLS", "SIP", "DNS", "HTTP/HTTPS", "SSL/TLS", "Fibra Óptica / Fiber Optics"]
},
{
  title_es: "Seguridad de Red",
  title_en: "Network Security",
  items: ["VPNs", "Segmentación de Red / Network Segmentation", "Check Point"]
}
];

const projects = [
  {
    name: "infra-docker-observability-stack",
    category: "devops",
    image: "watermarked_img_1078460927391815077.jpg",
    tags: ["Docker", "Prometheus", "Grafana"],
    url: "https://github.com/melchor2020/infra-docker-observability-stack",
    desc_es: "Observabilidad y alta disponibilidad con Docker Compose, Prometheus, alertas y documentación.",
    desc_en: "High-availability observability stack with Docker Compose, Prometheus, and alerting."
  },
{
  name: "ai-agents-n8n-blueprints",
  category: "ai",
  image: "watermarked_img_5839805477121700815.jpg",
  tags: ["n8n", "AI Agents", "RAG"],
  url: "https://github.com/melchor2020/ai-agents-n8n-blueprints",
  desc_es: "Flujos n8n para triaje de incidentes y asistentes RAG con guardrails de seguridad.",
  desc_en: "n8n workflows for incident triage and RAG assistants with security guardrails."
},
{
  name: "python-devops-toolkit",
  category: "devops",
  image: "watermarked_img_6831054391406872034.jpg",
  tags: ["Python", "Bash", "PostgreSQL"],
  url: "https://github.com/melchor2020/python-devops-toolkit",
  desc_es: "Auditoría de hardening Linux, respaldos PostgreSQL verificados SHA-256 y health checks.",
  desc_en: "Linux hardening audit, SHA-256 verified PostgreSQL backups, and health checks."
},
{
  name: "fullstack-php-bootstrap-portal",
  category: "web",
  image: "watermarked_img_10549723637824086555.jpg",
  tags: ["PHP 8.2", "MVC", "Bootstrap 5"],
  url: "https://github.com/melchor2020/fullstack-php-bootstrap-portal",
  desc_es: "Portal web full-stack MVC con MariaDB/MySQL (PDO) y CRUD completo de servicios.",
  desc_en: "Full-stack MVC web portal with MariaDB/MySQL (PDO) and full service CRUD."
},
{
  name: "delphi-lazarus-c-systems-lab",
  category: "systems",
  image: "watermarked_img_17554445095153304640.jpg",
  tags: ["Delphi", "Lazarus", "C"],
  url: "https://github.com/melchor2020/delphi-lazarus-c-systems-lab",
  desc_es: "Cliente de chat en Delphi/Lazarus y CLI en C (libcurl) conectado por webhook a n8n.",
  desc_en: "PC chat client in Delphi/Lazarus and C (libcurl) CLI connected to an n8n AI Agent."
},
{
  name: "android-velocimetro-app-client",
  category: "systems",
  image: "watermarked_img_4873661132536963206.jpg",
  tags: ["Delphi 12 CE", "Android", "GPS"],
  url: "https://github.com/melchor2020/android-velocimetro-app-client",
  desc_es: "Velocímetro GPS con estadísticas JSON persistentes, API de clima y espejo Android Studio.",
  desc_en: "GPS speedometer with persistent JSON stats, weather API, and Android Studio mirror."
}
];

let currentLang = "en";
let currentFilter = "all";

function renderCompetencies() {
  const grid = document.getElementById("competenciesGrid");
  grid.innerHTML = competencies.map(c => `
  <div class="col-md-6 col-lg-3">
  <div class="service-card h-100 d-flex flex-column">
  <div class="service-icon-box ${c.bg} mb-3">
  <i class="bi ${c.icon}"></i>
  </div>
  <h3 class="h6 fw-bold mb-2">${currentLang === "es" ? c.title_es : c.title_en}</h3>
  <p class="small text-muted flex-grow-1 mb-3">${currentLang === "es" ? c.desc_es : c.desc_en}</p>
  <a href="#projects" class="small fw-semibold text-dark text-decoration-none">
  ${currentLang === "es" ? "Explorar" : "Learn More"} <i class="bi bi-arrow-right ms-1"></i>
  </a>
  </div>
  </div>
  `).join("");

  const detailGrid = document.getElementById("detailedStackGrid");
  detailGrid.innerHTML = detailedStacks.map(s => `
  <div class="col-md-4">
  <h4 class="h6 fw-bold mb-3 text-teal">${currentLang === "es" ? s.title_es : s.title_en}</h4>
  <div class="d-flex flex-wrap gap-2">
  ${s.items.map(item => `<span class="tech-chip">${item}</span>`).join("")}
  </div>
  </div>
  `).join("");
}

function renderProjects() {
  const grid = document.getElementById("projectGrid");
  const filtered = currentFilter === "all"
  ? projects
  : projects.filter(p => p.category === currentFilter);

  grid.innerHTML = filtered.map(p => `
  <div class="col-md-6 col-lg-4">
  <div class="project-card h-100 d-flex flex-column">
  <div class="project-thumb">
  <img src="${p.image}" alt="${p.name}" />
  </div>
  <div class="p-4 d-flex flex-column flex-grow-1">
  <div class="d-flex align-items-start justify-content-between gap-2 mb-2">
  <h3 class="h6 fw-bold text-dark mb-0" style="word-break: break-word;">${p.name}</h3>
  <a href="${p.url}" target="_blank" rel="noopener" class="circle-arrow-btn" aria-label="View repository">
  <i class="bi bi-arrow-right"></i>
  </a>
  </div>
  <p class="small text-muted flex-grow-1 mb-3">${currentLang === "es" ? p.desc_es : p.desc_en}</p>
  <div class="d-flex flex-wrap gap-1">
  ${p.tags.map(t => `<span class="tech-chip">${t}</span>`).join("")}
  </div>
  </div>
  </div>
  </div>
  `).join("");
}

function applyLanguage() {
  document.documentElement.lang = currentLang;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (i18n[currentLang][key]) el.textContent = i18n[currentLang][key];
  });
    const toggleBtn = document.getElementById("langToggle");
    toggleBtn.innerHTML = `<i class="bi bi-translate me-1"></i><span>${currentLang === "es" ? "EN" : "ES"}</span>`;
    renderCompetencies();
    renderProjects();
}

document.getElementById("langToggle").addEventListener("click", () => {
  currentLang = currentLang === "es" ? "en" : "es";
  applyLanguage();
});

document.querySelectorAll(".filter-pill").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-pill").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.getAttribute("data-filter");
    renderProjects();
  });
});

document.addEventListener("DOMContentLoaded", applyLanguage);

const teamsBtn = document.getElementById("teamsBtn");
if (teamsBtn) {
  teamsBtn.addEventListener("click", () => {
    const teamsUser = "melchor.morales.garcia";
    navigator.clipboard.writeText(teamsUser).then(() => {
      const msg = document.getElementById("teamsToastMsg");
      if (msg) {
        msg.innerHTML = currentLang === "es"
          ? `MS Teams: <strong>${teamsUser}</strong> copiado al portapapeles.`
          : `MS Teams: <strong>${teamsUser}</strong> copied to clipboard.`;
      }
      const toastEl = document.getElementById("teamsToast");
      if (toastEl && window.bootstrap) {
        new bootstrap.Toast(toastEl, { delay: 3000 }).show();
      }
    }).catch(() => {
      prompt("MS Teams:", teamsUser);
    });
  });
}
