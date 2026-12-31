const i18n = {
  es: {
    nav_kpis: "Impacto",
    nav_stack: "Stack",
    nav_projects: "Proyectos",
    nav_contact: "Contacto",
    hero_badge: "Disponible para proyectos Remotos / Internacionales",
    hero_sub: "Senior IT / SRE, DevOps, Automatización con IA (n8n) y Desarrollo Full-Stack & Sistemas (Python, Bash, PHP, Delphi, C, Android).",
    hero_cta_projects: "Ver Portafolio",
    kpi_repos: "Repositorios Públicos",
    kpi_docs: "Docs Bilingües (EN/ES)",
    kpi_ops: "Enfoque SRE & DR",
    kpi_langs: "Lenguajes & Stacks",
    stack_title: "Stack Tecnológico",
    projects_title: "Galería de Proyectos",
    filter_all: "Todos",
    view_repo: "Ver repositorio",
    contact_title: "Contacto",
    contact_sub: "¿Buscas apoyo en infraestructura Linux, observabilidad, automatización con n8n o desarrollo a medida? Conversemos."
  },
  en: {
    nav_kpis: "Impact",
    nav_stack: "Stack",
    nav_projects: "Projects",
    nav_contact: "Contact",
    hero_badge: "Open to Remote / International Opportunities",
    hero_sub: "Senior IT / SRE, DevOps, AI Automation (n8n), and Full-Stack & Systems Development (Python, Bash, PHP, Delphi, C, Android).",
    hero_cta_projects: "View Portfolio",
    kpi_repos: "Public Repositories",
    kpi_docs: "Bilingual Docs (EN/ES)",
    kpi_ops: "SRE & DR Focus",
    kpi_langs: "Languages & Stacks",
    stack_title: "Technology Stack",
    projects_title: "Project Gallery",
    filter_all: "All",
    view_repo: "View repository",
    contact_title: "Contact",
    contact_sub: "Looking for help with Linux infrastructure, observability, n8n AI automation, or custom software? Let's talk."
  }
};

const projects = [
  {
    name: "infra-docker-observability-stack",
    category: "devops",
    icon: "bi-activity",
    tags: ["Docker", "Nginx", "Prometheus", "Grafana"],
    url: "https://github.com/melchor2020/infra-docker-observability-stack",
    desc_es: "Stack de observabilidad y alta disponibilidad con Docker Compose, Prometheus, alertas y documentación técnica.",
    desc_en: "High-availability observability stack with Docker Compose, Prometheus, alerting rules, and technical papers."
  },
  {
    name: "ai-agents-n8n-blueprints",
    category: "ai",
    icon: "bi-robot",
    tags: ["n8n", "AI Agents", "RAG", "JSON"],
    url: "https://github.com/melchor2020/ai-agents-n8n-blueprints",
    desc_es: "Flujos de n8n listos para producción para triaje de incidentes y asistentes RAG con guardrails de seguridad.",
    desc_en: "Production-ready n8n workflows for incident triage and RAG assistants with security guardrails."
  },
  {
    name: "python-devops-toolkit",
    category: "devops",
    icon: "bi-terminal-fill",
    tags: ["Python", "Bash", "Linux", "PostgreSQL"],
    url: "https://github.com/melchor2020/python-devops-toolkit",
    desc_es: "Auditoría de hardening Linux, respaldos PostgreSQL verificados con SHA-256 y health checks en Python.",
    desc_en: "Linux hardening audit, SHA-256 verified PostgreSQL backups, and Python HTTP health checks."
  },
  {
    name: "fullstack-php-bootstrap-portal",
    category: "web",
    icon: "bi-window-stack",
    tags: ["PHP 8.2", "MVC", "PDO", "Bootstrap 5"],
    url: "https://github.com/melchor2020/fullstack-php-bootstrap-portal",
    desc_es: "Portal web full-stack con arquitectura MVC, MariaDB/MySQL (PDO) y CRUD completo de servicios.",
    desc_en: "Full-stack web portal using MVC architecture, MariaDB/MySQL (PDO), and full service CRUD."
  },
  {
    name: "delphi-lazarus-c-systems-lab",
    category: "systems",
    icon: "bi-chat-dots-fill",
    tags: ["Delphi", "Lazarus", "C", "Webhook"],
    url: "https://github.com/melchor2020/delphi-lazarus-c-systems-lab",
    desc_es: "Cliente de chat para PC en Delphi/Lazarus y CLI en C (libcurl) conectado por webhook a agente IA en n8n.",
    desc_en: "PC chat client in Delphi/Lazarus and C (libcurl) CLI connected via webhook to an n8n AI Agent."
  },
  {
    name: "android-velocimetro-app-client",
    category: "systems",
    icon: "bi-speedometer2",
    tags: ["Delphi 12 CE", "FMX", "Android", "JSON"],
    url: "https://github.com/melchor2020/android-velocimetro-app-client",
    desc_es: "Velocímetro GPS en Delphi 12 CE con estadísticas persistentes en JSON, API de clima y espejo en Android Studio.",
    desc_en: "GPS speedometer in Delphi 12 CE with persistent JSON stats, weather API, and Android Studio mirror."
  }
];

let currentLang = "es";
let currentFilter = "all";

function renderProjects() {
  const grid = document.getElementById("projectGrid");
  const filtered = currentFilter === "all"
    ? projects
    : projects.filter(p => p.category === currentFilter);

  grid.innerHTML = filtered.map(p => `
    <div class="col-md-6 col-lg-4">
      <div class="glass-card p-4 h-100 d-flex flex-column">
        <div class="d-flex align-items-center justify-content-between mb-3">
          <div class="icon-box bg-info-subtle text-info">
            <i class="bi ${p.icon}"></i>
          </div>
          <span class="badge bg-black border border-secondary-subtle text-secondary text-uppercase">${p.category}</span>
        </div>
        <h3 class="h6 fw-bold text-light mb-2 font-mono">${p.name}</h3>
        <p class="small text-secondary flex-grow-1 mb-3">${currentLang === "es" ? p.desc_es : p.desc_en}</p>
        <div class="d-flex flex-wrap gap-1 mb-3">
          ${p.tags.map(t => `<span class="badge-chip">${t}</span>`).join("")}
        </div>
        <a href="${p.url}" target="_blank" rel="noopener" class="btn btn-outline-info btn-sm rounded-pill w-100 fw-semibold">
          <i class="bi bi-box-arrow-up-right me-1"></i>${i18n[currentLang].view_repo}
        </a>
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
  toggleBtn.innerHTML = `<i class="bi bi-translate me-1"></i>${currentLang === "es" ? "EN" : "ES"}`;
  renderProjects();
}

document.getElementById("langToggle").addEventListener("click", () => {
  currentLang = currentLang === "es" ? "en" : "es";
  applyLanguage();
});

document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => {
      b.classList.remove("active", "btn-info", "text-dark");
      b.classList.add("btn-outline-secondary");
    });
    btn.classList.add("active", "btn-info", "text-dark");
    btn.classList.remove("btn-outline-secondary");
    currentFilter = btn.getAttribute("data-filter");
    renderProjects();
  });
});

applyLanguage();
