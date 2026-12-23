/* ==========================================================================
   MOHAMMED FARMAN — PORTFOLIO INTERACTIVITY & PROJECT DATA
   Edit the PROJECTS array below to add, update, or remove projects.
   Leave optional URL fields empty ("") when a link is not available yet —
   empty buttons will automatically stay hidden.
   ========================================================================== */

"use strict";

/* --------------------------------------------------------------------------
   PROJECTS DATA
   Only include facts verified by your resume, reports, repos, and recordings.
   -------------------------------------------------------------------------- */
const PROJECTS = [
  {
    id: "enterprise-mfa",
    title: "Enterprise Multi-Factor Authentication (MFA) & IAM Architecture",
    context: "Internship Project • Spinnaker Analytics LLC",
    badgeType: "badge-teal",
    year: "2026",
    categories: ["iam", "devsecops", "soc"],
    domainsLabel: "IAM • Secure-by-Design Auth • CI/CD Verification",
    summary:
      "Risk-tiered enterprise MFA system using least-privilege OpenLDAP, Keycloak 26.0.7 (OIDC/PKCE S256), custom Java SPI, Python FastAPI OTP bridge (HMAC-hashed OTPs), WebAuthn/FIDO2, OpenVPN/FreeRADIUS, and Wazuh SIEM (18/18 CI checks passed).",
    techTags: [
      "Keycloak 26.0.7",
      "OpenLDAP",
      "WebAuthn / FIDO2",
      "TOTP & Backup Codes",
      "Java SPI & Python FastAPI",
      "OpenVPN & FreeRADIUS",
      "Wazuh SIEM 4.9",
      "GitHub Actions CI/CD"
    ],
    challenge:
      "Modernise a simulated enterprise's legacy single-factor authentication baseline (5 critical gaps identified across LDAP binds, missing lockout, and unmonitored logins) into a risk-tiered, accessible, SIEM-monitored MFA architecture mapped to GDPR and HIPAA.",
    environment:
      "Self-contained Docker Compose lab (also executed end-to-end in GitHub Actions CI) running OpenLDAP, Keycloak 26.0.7, PostgreSQL, custom Java SPI (mfa-bridge-authenticator), Python FastAPI OTP bridge, Mailpit, mock SMS gateway, corp-portal/hr-portal OIDC apps, OpenVPN 2.6 + FreeRADIUS 3.2, and Wazuh Manager 4.9.",
    architectureFlow: [
      "OpenLDAP (Read-Only)",
      "Keycloak 26.0.7 (OIDC/PKCE)",
      "WebAuthn / TOTP / OTP Bridge",
      "SSO Apps & OpenVPN/RADIUS",
      "Wazuh SIEM (Rules 100500–100549)"
    ],
    architectureCaption:
      "Enterprise IAM reference architecture documented in the MFA Implementation Report (submitted November 2026).",
    metrics: [
      { value: "18 / 18", label: "Automated CI/CD verification checks passed (8m 5s)" },
      { value: "9 s", label: "IR drill Time to Detect (Rule 100522)" },
      { value: "136 s", label: "IR drill Time to Contain (sessions 2 → 0)" },
      { value: "50 Rules", label: "Custom Wazuh decoders & rules (100500–100549)" }
    ],
    whatIBuilt: [
      "Audited the pre-MFA legacy baseline with scripts/assess_baseline.py, documenting 5 critical gaps (single-factor access, no lockout, cleartext LDAP binds, missing ppolicy, unmonitored legacy logins).",
      "Engineered risk-tiered MFA in Keycloak 26.0.7 (OIDC + PKCE S256) with least-privilege read-only OpenLDAP bind: WebAuthn/FIDO2 (AAL3) for privileged roles, TOTP (AAL2) for general workforce, accessible SMS/Email OTP fallback, and 12 single-use recovery codes.",
      "Built a custom Java SPI (mfa-bridge-authenticator) and Python FastAPI service (mfa-otp-bridge) with rate limiting (3/min, 10/hr per user), HMAC-hashed OTPs, and masked destination logs to prevent credential leakage.",
      "Integrated OpenVPN 2.6 + FreeRADIUS 3.2 (rlm_rest) enforcing password + TOTP challenge-response for remote access.",
      "Configured Wazuh Manager 4.9 custom decoders and 50 detection rules (100500–100549) plus automated GitHub Actions CI/CD verification and GDPR/HIPAA compliance documentation."
    ],
    whatITested:
      "Ran 18 automated end-to-end verification checks in GitHub Actions (Run #4, commit 1b2cba3) covering LDAP bind, OIDC/PKCE, Email/SMS OTP replay rejection, TOTP + SSO step-up auth (/finance AAL2, /admin AAL3), WebAuthn, backup codes, FreeRADIUS/OpenVPN, and live Wazuh alerting. Also executed a simulated IR drill (credential stuffing → OTP bombing → OTP guessing) against j.doe.",
    securityConcepts: [
      "Authentication vs. Authorization & Least Privilege",
      "Risk-Tiered MFA (AAL1–AAL3) & Phishing Resistance",
      "OIDC + PKCE (S256), HMAC-Hashed OTPs & Token Hygiene",
      "RADIUS / OpenVPN Remote Access MFA",
      "Custom SIEM Decoders, Rules & Automated Containment",
      "GDPR (Art. 25/32/33) & HIPAA §164.312 Mapping"
    ],
    result:
      "18/18 CI checks passed with archived SHA-256 evidence bundles. During the simulated IR drill, Wazuh raised Rule 100522 (OTP bombing) in 9 seconds and automated containment completed in 136 seconds (2 → 0 active sessions, account disabled, OTP channel locked). Rule 100523 (repeated MFA failures) did not fire because proactive rate limiting refused 4 of 6 rapid OTP requests before brute-force exhaustion.",
    whatILearned:
      "Takeaways documented in the after-action report: per-user OTP rate limits effectively cap SMS bombing and should be monitored (Rule 100521); fallback-tier recovery must include a directory password reset when credentials are leaked; and revoking Keycloak SSO sessions alone leaves app-level cookies valid until expiry unless OIDC back-channel logout is configured.",
    skillsDemonstrated: [
      "Keycloak",
      "OpenLDAP",
      "WebAuthn / FIDO2",
      "Java (SPI)",
      "Python (FastAPI)",
      "OpenVPN & FreeRADIUS",
      "Wazuh SIEM",
      "Docker Compose",
      "GitHub Actions CI/CD"
    ],
    screenshots: [
      {
        src: "assets/screenshots/mfa-ci-summary.png",
        caption:
          "GitHub Actions CI/CD Run #4 on farman868's repository (8m 5s total): Static checks + SPI compile, 10-container end-to-end lab verification, 18/18 checks passed."
      },
      {
        src: "assets/screenshots/mfa-verification-matrix.png",
        caption:
          "End-to-end verification matrix (checks 1–9): container health, LDAP bind, Keycloak OIDC/PKCE S256, Email/SMS OTP replay rejection, TOTP + SSO, WebAuthn AAL3."
      },
      {
        src: "assets/screenshots/mfa-baseline-assessment.png",
        caption:
          "Pre-MFA baseline security assessment (B1–B8) documenting legacy single-factor, lockout, cleartext LDAP, ppolicy, and monitoring gaps."
      },
      {
        src: "assets/screenshots/mfa-ir-drill-outcomes.png",
        caption:
          "Simulated IR drill outcome checks (honestly noting Rule 100523 was prevented by upstream OTP rate limiting)."
      },
      {
        src: "assets/screenshots/mfa-ir-drill-metrics.png",
        caption:
          "Quantitative IR drill metrics: 9s Time to Detect, 136s Time to Contain, 2 → 0 active sessions, 4/6/4 OTP requests refused by rate limiting."
      }
    ],
    links: {
      github: "https://github.com/farman868/MFA-",
      linkedinPost: "https://www.linkedin.com/feed/update/urn:li:activity:7532077915921084416/",
      demo: "",
      docs: ""
    }
  },
  {
    id: "waf-safeline-dvwa",
    title: "SafeLine WAF Traffic Inspection, Hardening & Performance Testing",
    context: "Internship Project • Spinnaker Analytics LLC",
    badgeType: "badge-teal",
    year: "2026",
    categories: ["websec", "soc"],
    domainsLabel: "Application Security • TLS • PCI DSS Controls",
    summary:
      "Deployed containerised SafeLine WAF v9.4.3 via Docker on Ubuntu 24.04 with TLS isolation in front of Apache2/DVWA, tuned rate limits against false positives, validated SQLi/XSS/SSRF/CSRF blocking, and benchmarked latency with ApacheBench.",
    techTags: [
      "SafeLine WAF v9.4.3",
      "Docker",
      "Ubuntu Server 24.04",
      "OpenSSL / TLS",
      "Apache2 & MySQL",
      "Kali Linux",
      "ApacheBench",
      "OWASP Top 10"
    ],
    challenge:
      "Deploy a reverse-proxy Web Application Firewall in front of an isolated vulnerable PHP/MySQL target (DVWA) to inspect HTTP/HTTPS traffic, enforce OWASP Top 10 filtering and rate limiting, log blocked attacks, and quantify proxy latency under load.",
    environment:
      "VMware Workstation Pro lab running Ubuntu Server 24.04 LTS with containerised SafeLine WAF Community Edition v9.4.3 (safeline-tengine + safeline-mgt) on ports 80/443 (management isolated on HTTPS port 9443), proxying to Apache2 shifted to port 8080 hosting DVWA and MySQL.",
    architectureFlow: [
      "Kali Linux Client",
      "SafeLine WAF (80 / 443)",
      "Apache2 Backend (8080)",
      "DVWA (PHP App)",
      "MySQL Database"
    ],
    architectureCaption:
      "Reverse-proxy architecture from the WAF Architecture & Deployment Plan PDF. Admin console is isolated on HTTPS port 9443.",
    metrics: [
      { value: "44.12%", label: "Blocked rate in dashboard snapshot (43 / 102 req)" },
      { value: "100%", label: "ApacheBench completion (1,000 req, 0 failed)" },
      { value: "347.6 ms", label: "Avg WAF latency under -c 50 load (vs 19.4 ms direct)" },
      { value: "30 / 10s", label: "Tuned HTTP Flood threshold (60-min block)" }
    ],
    whatIBuilt: [
      "Deployed containerised SafeLine WAF Community Edition v9.4.3 using Docker on Ubuntu Server 24.04 LTS and configured a self-signed OpenSSL PEM certificate for HTTPS inspection.",
      "Shifted Apache2 from port 80 to port 8080 to isolate the backend DVWA/MySQL application so external requests cannot bypass the WAF.",
      "Enabled Semantic Analysis modules (SQLi, XSS, CMD Inj, File Upload/Include, CSRF, SSRF) in Balance Mode and created a custom Allow/Deny rule ('block kali').",
      "Tuned HTTP Flood rate limiting from an initial test threshold (3 req/10s, 1-min block) to 30 req/10s (60-min block) to reduce false positives during normal browsing.",
      "Isolated the management console on HTTPS port 9443 with host-only Docker credential resets (compensating control for Community Edition lacking multi-user RBAC)."
    ],
    whatITested:
      "Tested from a Kali Linux VM against DVWA: SQL Injection (?id=-1' OR '1'='1), XSS (?name=<script>alert(1)</script>), SSRF targeting AWS metadata (169.254.169.254), hybrid CSRF + XSS password change, custom deny-list enforcement on login.php, and ApacheBench load testing (ab -n 1000 -c 50). All attack vectors were mitigated with 403 Access Forbidden / dropped connections and logged in SafeLine.",
    securityConcepts: [
      "Web Application Firewall (WAF) Filtering",
      "HTTP/HTTPS Reverse Proxy & Defense-in-Depth Isolation",
      "OWASP Top 10 Mitigation (A01, A03, A10:2021)",
      "Rate Limiting & False Positive Tuning (Product Balance)",
      "PCI DSS Req. 6.6 / 6.4.2 Compensating Controls",
      "Centralised Attack Logging & Performance Benchmarking"
    ],
    result:
      "Verified real-time blocking and logging of SQLi, XSS, SSRF, hybrid CSRF/XSS, and HTTP Flood traffic. ApacheBench confirmed 0 failed requests across 1,000 concurrent requests through the WAF proxy (143.84 req/sec vs. 2,572.19 req/sec direct baseline).",
    whatILearned:
      "Key deployment lessons documented in the report: OpenSSL certificate uploads fail without full PEM header/footer markers; balancing strictness (Strict vs. Balance vs. Audit mode) is essential to avoid false positives; and PCI DSS alignment in a lab demonstrates compensating controls rather than formal audit certification.",
    skillsDemonstrated: [
      "SafeLine WAF",
      "Docker",
      "Ubuntu Server 24.04",
      "Apache2",
      "MySQL",
      "Kali Linux",
      "ApacheBench",
      "OpenSSL / TLS",
      "OWASP Top 10"
    ],
    screenshots: [
      {
        src: "assets/screenshots/waf-statistics-dashboard.png",
        caption:
          "SafeLine WAF Statistics dashboard tracking total requests (102), blocked events (43), and blocked rate (44.12%)."
      },
      {
        src: "assets/screenshots/waf-attacks-log.png",
        caption:
          "Centralised Attacks event log showing blocked SSRF, XSS, and SQL Injection payloads targeting DVWA."
      },
      {
        src: "assets/screenshots/waf-sql-blocked-kali.png",
        caption:
          "Kali Linux attacker view receiving SafeLine WAF's 'Access Forbidden' block page on an SQL Injection test."
      },
      {
        src: "assets/screenshots/waf-semantic-rules.png",
        caption:
          "Semantic Analysis configuration with SQLi, XSS, CMD Inj, File Upload, and File Inclusion enabled in Balance Mode."
      },
      {
        src: "assets/screenshots/waf-allow-deny-log.png",
        caption:
          "Allow & Deny log verifying enforcement of the custom 'block kali' deny rule on /DVWA/login.php."
      },
      {
        src: "assets/screenshots/waf-apachebench-proxy.png",
        caption:
          "ApacheBench stress test through the WAF proxy (ab -n 1000 -c 50): 143.84 req/sec, 347.613 ms mean, 0 failed requests."
      }
    ],
    links: {
      github: "https://github.com/farman868/safeline-waf-dvwa-implementation",
      linkedinPost: "https://www.linkedin.com/feed/update/urn:li:activity:7522007398593482752/",
      demo: "",
      docs: ""
    }
  },
  {
    id: "unified-home-soc-devsecops",
    title: "Unified Home SOC, AI Triage & Automated DevSecOps Lab",
    context: "Self-Hosted Virtualized Lab",
    badgeType: "badge-accent",
    year: "2026",
    categories: ["devsecops", "soc"],
    domainsLabel: "DevSecOps • AI-Assisted Triage • Network Security",
    summary:
      "Multi-VM virtualised lab combining pfSense 2.9.0 segmentation, Wazuh SIEM, Windows Sysmon, NetAlertX, a webhook-driven Dify AI alert-summarisation pipeline into Grafana, and 5 automated SAST/SCA/secret scanners.",
    techTags: [
      "VMware Workstation Pro",
      "pfSense 2.9.0",
      "Wazuh SIEM",
      "Windows Sysmon",
      "Dify AI API",
      "Grafana",
      "NetAlertX",
      "Kali Linux & Hydra",
      "SonarQube",
      "Semgrep",
      "Bandit",
      "Gitleaks",
      "OWASP Dependency-Check"
    ],
    challenge:
      "Build a self-hosted virtual lab that models a monitored enterprise network—combining network segmentation, centralised endpoint/SIEM logging, AI-assisted alert summarisation, and automated application security scanning in one environment.",
    environment:
      "Multi-VM lab hosted in VMware Workstation Pro with Ubuntu Server, Windows 10, Kali Linux, and pfSense 2.9.0 virtual machines isolated on custom virtual subnets.",
    architectureFlow: [
      "Kali / Lab Endpoints",
      "pfSense 2.9.0 Firewall",
      "Ubuntu & Windows + Sysmon",
      "Wazuh SIEM + ~/soc-forwarder",
      "Dify API & Grafana Infinity"
    ],
    architectureCaption:
      "Conceptual flow verified from lab documentation and screen recording (Screen Recording 2026-10-23). Automated scanners (SonarQube, Semgrep, Bandit, Gitleaks, OWASP Dependency-Check) map findings to OWASP Top 10 and SANS CWE in Grafana.",
    metrics: [
      { value: "4+ VMs", label: "Ubuntu, Windows 10, Kali, pfSense 2.9.0" },
      { value: "5 Scanners", label: "SonarQube, Semgrep, Bandit, Gitleaks, Dependency-Check" },
      { value: "AI Pipeline", label: "Wazuh → ~/soc-forwarder → Dify API → Grafana" }
    ],
    whatIBuilt: [
      "Architected a multi-VM virtualised security lab in VMware Workstation Pro using custom virtual subnets to isolate lab infrastructure.",
      "Configured pfSense 2.9.0 firewall and routing rules across virtual subnets (WAN/LAN segmentation) to control traffic flow and enable firewall monitoring.",
      "Deployed a Wazuh SIEM manager and endpoint agents across Ubuntu Server and Windows virtual machines with Windows Sysmon telemetry forwarding.",
      "Built an Ubuntu webhook forwarder (~/soc-forwarder) to receive Wazuh alerts, forward them to the Dify AI API for automated summarisation, and map JSON payloads for Grafana Infinity dashboards alongside NetAlertX and pfSense blocked-traffic tables.",
      "Integrated SonarQube, Semgrep, Bandit, Gitleaks, and OWASP Dependency-Check into an automated security scanning workflow mapped to OWASP Top 10 and SANS CWE categories."
    ],
    whatITested:
      "Simulated RDP brute-force activity from the Kali Linux VM using Hydra v9.7 inside the isolated lab network and verified live pfSense blocked-traffic logs (UDP/5355), NetAlertX device discovery, Wazuh alert forwarding (HTTP 200 webhook responses), and Grafana dashboard visualisation.",
    securityConcepts: [
      "Network Segmentation & Firewall Filtering",
      "Centralised Logging & SIEM Ingestion",
      "Endpoint Telemetry (Sysmon)",
      "AI-Assisted Alert Summarisation (Dify API)",
      "Static Analysis (SAST), Secret Scanning & SCA",
      "OWASP Top 10 & SANS CWE Risk Mapping"
    ],
    result:
      "Established a working self-hosted lab unifying pfSense firewall monitoring, Wazuh/Sysmon telemetry, webhook-driven AI alert summarisation into Grafana, and automated DevSecOps scan visibility.",
    whatILearned: "", // Add your personal reflections and troubleshooting lessons here.
    skillsDemonstrated: [
      "Wazuh SIEM",
      "Windows Sysmon",
      "Dify AI API",
      "pfSense",
      "Grafana",
      "NetAlertX",
      "VMware Workstation Pro",
      "Kali Linux",
      "Hydra",
      "SonarQube",
      "Semgrep",
      "Bandit",
      "Gitleaks",
      "OWASP Dependency-Check"
    ],
    screenshots: [
      {
        src: "assets/screenshots/soc-grafana-dashboard.png",
        caption:
          "Grafana 'Network Security and AI Operations' dashboard showing NetAlertX inventory, Wazuh Alert Gauge (avg level 7 / max firedtimes 168), pfSense blocked UDP/5355 logs, and Dify AI alert summaries."
      },
      {
        src: "assets/screenshots/soc-wazuh-forwarder.png",
        caption:
          "Ubuntu VM running ~/soc-forwarder receiving alerts from Wazuh, forwarding to the Dify API, and formatting JSON selectors for Grafana Infinity."
      },
      {
        src: "assets/screenshots/soc-pfsense-console.png",
        caption:
          "pfSense 2.9.0-RELEASE firewall VM console managing WAN (em0) and LAN (em1) lab interfaces."
      },
      {
        src: "assets/screenshots/soc-kali-hydra-sim.png",
        caption:
          "Kali Linux VM running a Hydra v9.7 RDP simulation inside the isolated VMware Workstation Pro lab."
      }
    ],
    links: {
      github: "https://github.com/farman868/home-soc-wazuh-pfsense-lab",
      linkedinPost: "https://www.linkedin.com/feed/update/urn:li:activity:7519413067089154048/",
      demo: "https://drive.google.com/file/d/1a3oiIgfNwug6nGBdphf2eYylxWiGUAjw/view?usp=drivesdk",
      docs: ""
    }
  }
];

/* --------------------------------------------------------------------------
   SAFE DOM HELPERS (prevents XSS by avoiding raw HTML interpolation)
   -------------------------------------------------------------------------- */
function createEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (typeof text === "string") el.textContent = text;
  return el;
}

function createExternalLink(url, label, className) {
  if (!url || !/^https?:\/\//i.test(url)) return null;
  const link = createEl("a", className, label);
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
}

/* --------------------------------------------------------------------------
   RENDER PROJECT CARDS
   -------------------------------------------------------------------------- */
const projectsGrid = document.getElementById("projects-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
let lastFocusedElement = null;
let lastLightboxTrigger = null;

function renderProjects(filter = "all") {
  if (!projectsGrid) return;
  projectsGrid.innerHTML = "";

  const visibleProjects =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(filter));

  visibleProjects.forEach((project) => {
    const card = createEl("article", "project-card");

    const top = createEl("div", "project-card-top");
    top.appendChild(createEl("span", `badge ${project.badgeType}`, project.context));
    top.appendChild(createEl("span", "project-year", project.year));
    card.appendChild(top);

    card.appendChild(createEl("h3", "project-title", project.title));
    card.appendChild(createEl("p", "project-domains", project.domainsLabel));
    card.appendChild(createEl("p", "project-summary", project.summary));

    const tagList = createEl("ul", "tag-list project-card-tags");
    project.techTags.slice(0, 6).forEach((tech) => {
      tagList.appendChild(createEl("li", "tag", tech));
    });
    if (project.techTags.length > 6) {
      tagList.appendChild(
        createEl("li", "tag tag-muted", `+${project.techTags.length - 6} more`)
      );
    }
    card.appendChild(tagList);

    const footer = createEl("div", "project-card-footer");
    const viewBtn = createEl("button", "btn btn-primary btn-sm", "View Project");
    viewBtn.type = "button";
    viewBtn.setAttribute("aria-label", `View details for ${project.title}`);
    viewBtn.addEventListener("click", () => openProjectModal(project, viewBtn));
    footer.appendChild(viewBtn);

    const ghLink = createExternalLink(project.links.github, "GitHub", "btn btn-secondary btn-sm");
    if (ghLink) footer.appendChild(ghLink);

    const liLink = createExternalLink(
      project.links.linkedinPost,
      "LinkedIn Proof",
      "btn btn-secondary btn-sm"
    );
    if (liLink) footer.appendChild(liLink);

    const demoLink = createExternalLink(project.links.demo, "Watch Demo", "btn btn-ghost btn-sm");
    if (demoLink) footer.appendChild(demoLink);

    card.appendChild(footer);
    projectsGrid.appendChild(card);
  });
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const selected = btn.dataset.filter || "all";
    filterButtons.forEach((other) => {
      const isActive = other === btn;
      other.classList.toggle("active", isActive);
      other.setAttribute("aria-pressed", String(isActive));
    });
    renderProjects(selected);
  });
});

/* --------------------------------------------------------------------------
   PROJECT DETAILS MODAL
   -------------------------------------------------------------------------- */
const modal = document.getElementById("project-modal");
const modalContext = document.getElementById("modal-context");
const modalTitle = document.getElementById("modal-title");
const modalBody = document.getElementById("modal-body");
const modalFooter = document.getElementById("modal-footer");
const modalCloseBtn = document.getElementById("modal-close-btn");

function addDetailParagraph(container, heading, text) {
  if (!text) return;
  const block = createEl("section", "detail-block");
  block.appendChild(createEl("h3", "", heading));
  block.appendChild(createEl("p", "", text));
  container.appendChild(block);
}

function addDetailList(container, heading, items) {
  if (!items || items.length === 0) return;
  const block = createEl("section", "detail-block");
  block.appendChild(createEl("h3", "", heading));
  const list = createEl("ul", "detail-list");
  items.forEach((item) => list.appendChild(createEl("li", "", item)));
  block.appendChild(list);
  container.appendChild(block);
}

function openProjectModal(project, triggerEl) {
  if (!modal || !modalBody || !modalFooter) return;
  lastFocusedElement = triggerEl || document.activeElement;

  modalContext.textContent = `${project.context} • ${project.year}`;
  modalTitle.textContent = project.title;
  modalBody.innerHTML = "";
  modalFooter.innerHTML = "";

  // Key verified metrics strip
  if (project.metrics && project.metrics.length > 0) {
    const metricsBlock = createEl("section", "detail-block");
    metricsBlock.appendChild(createEl("h3", "", "Verified Lab Evidence & Metrics"));
    const grid = createEl("div", "metrics-grid");
    project.metrics.forEach((m) => {
      const card = createEl("div", "metric-card");
      card.appendChild(createEl("span", "metric-value", m.value));
      card.appendChild(createEl("span", "metric-label", m.label));
      grid.appendChild(card);
    });
    metricsBlock.appendChild(grid);
    modalBody.appendChild(metricsBlock);
  }

  addDetailParagraph(modalBody, "Challenge / Objective", project.challenge);
  addDetailParagraph(modalBody, "Environment", project.environment);

  if (project.architectureFlow && project.architectureFlow.length > 0) {
    const archBlock = createEl("section", "detail-block");
    archBlock.appendChild(createEl("h3", "", "Lab Architecture (Conceptual Flow)"));
    const flow = createEl("div", "arch-flow");
    project.architectureFlow.forEach((node, index) => {
      flow.appendChild(createEl("span", "arch-node", node));
      if (index < project.architectureFlow.length - 1) {
        const arrow = createEl("span", "arch-arrow", "→");
        arrow.setAttribute("aria-hidden", "true");
        flow.appendChild(arrow);
      }
    });
    archBlock.appendChild(flow);
    if (project.architectureCaption) {
      archBlock.appendChild(createEl("p", "arch-caption", project.architectureCaption));
    }
    modalBody.appendChild(archBlock);
  }

  addDetailList(modalBody, "What I Built", project.whatIBuilt);
  addDetailParagraph(modalBody, "What I Tested", project.whatITested);
  addDetailList(modalBody, "Security Concepts Demonstrated", project.securityConcepts);
  addDetailParagraph(modalBody, "Result", project.result);
  addDetailParagraph(modalBody, "What I Learned", project.whatILearned);

  // Evidence screenshots gallery
  if (project.screenshots && project.screenshots.length > 0) {
    const shotBlock = createEl("section", "detail-block");
    shotBlock.appendChild(createEl("h3", "", "Screenshots & Proof (Click to Enlarge)"));
    const shotGrid = createEl("div", "screenshot-grid");
    project.screenshots.forEach((shot) => {
      const fig = createEl("figure", "shot-card");
      const btn = createEl("button", "shot-btn");
      btn.type = "button";
      btn.setAttribute("aria-label", `Enlarge screenshot: ${shot.caption}`);
      const img = document.createElement("img");
      img.src = shot.src;
      img.alt = shot.caption;
      img.loading = "lazy";
      btn.appendChild(img);
      btn.addEventListener("click", () => openLightbox(shot.src, shot.caption, btn));
      fig.appendChild(btn);
      fig.appendChild(createEl("figcaption", "shot-caption", shot.caption));
      shotGrid.appendChild(fig);
    });
    shotBlock.appendChild(shotGrid);
    modalBody.appendChild(shotBlock);
  }

  if (project.skillsDemonstrated && project.skillsDemonstrated.length > 0) {
    const skillsBlock = createEl("section", "detail-block");
    skillsBlock.appendChild(createEl("h3", "", "Skills & Tools Demonstrated"));
    const tags = createEl("ul", "tag-list");
    project.skillsDemonstrated.forEach((skill) => tags.appendChild(createEl("li", "tag", skill)));
    skillsBlock.appendChild(tags);
    modalBody.appendChild(skillsBlock);
  }

  const linksWrap = createEl("div", "modal-links");
  const linkConfigs = [
    { url: project.links.github, label: "View GitHub", cls: "btn btn-primary btn-sm" },
    { url: project.links.linkedinPost, label: "LinkedIn Proof", cls: "btn btn-secondary btn-sm" },
    { url: project.links.docs, label: "View Documentation", cls: "btn btn-secondary btn-sm" },
    { url: project.links.demo, label: "Watch Demo", cls: "btn btn-secondary btn-sm" }
  ];

  let addedLinks = 0;
  linkConfigs.forEach((cfg) => {
    const anchor = createExternalLink(cfg.url, cfg.label, cfg.cls);
    if (anchor) {
      linksWrap.appendChild(anchor);
      addedLinks += 1;
    }
  });

  if (addedLinks === 0) {
    linksWrap.appendChild(
      createEl("span", "pending-note", "Public repo, screenshots, and write-up links not yet added.")
    );
  }

  modalFooter.appendChild(linksWrap);

  const doneBtn = createEl("button", "btn btn-ghost btn-sm", "Close");
  doneBtn.type = "button";
  doneBtn.addEventListener("click", closeProjectModal);
  modalFooter.appendChild(doneBtn);

  modal.hidden = false;
  document.body.classList.add("modal-open");
  modalCloseBtn.focus();
}

function closeProjectModal() {
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.classList.remove("modal-open");
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
}

if (modal && modalCloseBtn) {
  modalCloseBtn.addEventListener("click", closeProjectModal);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeProjectModal();
  });
}

/* --------------------------------------------------------------------------
   ACCESSIBLE IMAGE LIGHTBOX
   -------------------------------------------------------------------------- */
const lightbox = document.getElementById("image-lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxCloseBtn = document.getElementById("lightbox-close-btn");

function openLightbox(src, caption, triggerEl) {
  if (!lightbox || !lightboxImg || !lightboxCaption) return;
  lastLightboxTrigger = triggerEl || document.activeElement;
  lightboxImg.src = src;
  lightboxImg.alt = caption;
  lightboxCaption.textContent = caption;
  lightbox.hidden = false;
  lightboxCloseBtn.focus();
}

function closeLightbox() {
  if (!lightbox || lightbox.hidden) return;
  lightbox.hidden = true;
  lightboxImg.src = "";
  if (lastLightboxTrigger && typeof lastLightboxTrigger.focus === "function") {
    lastLightboxTrigger.focus();
  }
}

if (lightbox && lightboxCloseBtn) {
  lightboxCloseBtn.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (lightbox && !lightbox.hidden) {
      closeLightbox();
    } else {
      closeProjectModal();
      closeMobileNav();
    }
  }
});

/* Focus trap for active modal / lightbox */
document.addEventListener("keydown", (event) => {
  if (event.key !== "Tab") return;
  const activeDialog =
    lightbox && !lightbox.hidden ? lightbox : modal && !modal.hidden ? modal : null;
  if (!activeDialog) return;

  const focusable = activeDialog.querySelectorAll(
    'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
  );
  if (focusable.length === 0) return;

  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

/* --------------------------------------------------------------------------
   MOBILE NAVIGATION TOGGLE
   -------------------------------------------------------------------------- */
const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.getElementById("primary-nav");

function closeMobileNav() {
  if (!navToggle || !siteNav) return;
  navToggle.setAttribute("aria-expanded", "false");
  siteNav.classList.remove("open");
}

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!isExpanded));
    siteNav.classList.toggle("open", !isExpanded);
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMobileNav);
  });
}

/* --------------------------------------------------------------------------
   COPY EMAIL BUTTON
   -------------------------------------------------------------------------- */
const copyStatus = document.getElementById("copy-status");
document.querySelectorAll("[data-copy]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const value = btn.dataset.copy;
    if (!value) return;

    try {
      await navigator.clipboard.writeText(value);
      btn.textContent = "Copied";
      if (copyStatus) copyStatus.textContent = `Copied ${value} to clipboard.`;
      setTimeout(() => {
        btn.textContent = "Copy";
      }, 2000);
    } catch {
      if (copyStatus) copyStatus.textContent = `Copy unavailable. Email: ${value}`;
    }
  });
});

/* --------------------------------------------------------------------------
   RESUME LINK HELPER (friendly message when PDF isn't uploaded yet)
   -------------------------------------------------------------------------- */
const resumeNote = document.getElementById("resume-note");
const resumeLink = document.querySelector("[data-resume-link]");
if (resumeLink && resumeNote && window.location.protocol !== "file:") {
  resumeLink.addEventListener("click", async (event) => {
    try {
      const response = await fetch(resumeLink.getAttribute("href"), { method: "HEAD" });
      if (!response.ok) {
        event.preventDefault();
        resumeNote.hidden = false;
        resumeNote.textContent =
          "Resume PDF is not uploaded yet — place your redacted file at assets/Mohammed-Farman-Resume.pdf.";
      }
    } catch {
      /* Allow normal link navigation if HEAD check is blocked. */
    }
  });
}

/* --------------------------------------------------------------------------
   INIT
   -------------------------------------------------------------------------- */
const yearSpan = document.getElementById("current-year");
if (yearSpan) yearSpan.textContent = String(new Date().getFullYear());

renderProjects("all");
