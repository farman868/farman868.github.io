/* ==========================================================================
   Mohammed Farman — L1 SOC Analyst Portfolio Script
   Pure vanilla JavaScript. Zero third-party libraries, cookies, or trackers.
   ========================================================================== */

(function () {
  "use strict";

  /* ================= EDIT: PROJECTS CASE STUDY DATA =================
     Each key matches a data-project-id button in index.html.
     You can swap the SVG architecture image paths with sanitized VM
     screenshots inside assets/images/ at any time.
  =================================================================== */
  const PROJECTS = {
    "home-soc-devsecops": {
      title: "Unified Home SOC & Automated DevSecOps Lab",
      domain: "SOC & SIEM · DevSecOps",
      type: "Unified Home Lab · 2026",
      image: "assets/images/soc-devsecops-arch.svg",
      caption: "Unified lab architecture combining pfSense, Wazuh SIEM, Windows Sysmon, SAST/SCA scanners, and Grafana dashboards.",
      story: [
        {
          label: "Challenge",
          text: "Build a single self-hosted virtualized cybersecurity environment covering both live runtime visibility (SOC/SIEM monitoring) and shift-left code security (SAST, secret detection, and dependency scanning)."
        },
        {
          label: "Environment",
          text: "Multi-VM lab running on VMware Workstation Pro using custom virtual subnets routed through pfSense, paired with Wazuh SIEM, Windows Sysmon endpoints, Ubuntu Server, open-source DevSecOps scanners, and Grafana."
        },
        {
          label: "What I Built",
          text: "Configured pfSense for virtual subnet routing and firewalling, deployed Wazuh SIEM manager/agent telemetry with Windows Sysmon endpoint logging, and integrated SonarQube, Semgrep, Bandit, Gitleaks, and OWASP Dependency-Check into a unified code review framework feeding OWASP Top 10 and SANS CWE dashboards in Grafana."
        },
        {
          label: "What I Tested",
          text: "Validated virtual subnet routing through pfSense, verified Windows Sysmon event forwarding into Wazuh SIEM, ran automated static analysis, secret scanning, and dependency vulnerability checks, and confirmed centralized visibility in Grafana."
        },
        {
          label: "Security Concepts",
          text: "Centralized Security Monitoring (SIEM), Network Segmentation & Firewall Routing, Endpoint Telemetry (Sysmon), Static Application Security Testing (SAST), Software Composition Analysis (SCA), Secret Detection, and OWASP Top 10 / SANS CWE Compliance."
        },
        {
          label: "Outcome",
          text: "Delivered an integrated home security lab unifying SOC endpoint monitoring and automated DevSecOps code scanning inside one virtualized environment."
        },
        {
          label: "What I Learned",
          text: "Gained hands-on insight into how network firewalls, endpoint log pipelines, static security scanners, and compliance dashboards complement one another across the security lifecycle."
        }
      ],
      tools: [
        "VMware Workstation Pro",
        "pfSense",
        "Wazuh SIEM",
        "Windows Sysmon",
        "Ubuntu Server",
        "SonarQube",
        "Semgrep",
        "Bandit",
        "Gitleaks",
        "OWASP Dependency-Check",
        "Grafana"
      ],
      links: [
        {
          label: "View Documentation (GitHub)",
          url: "https://github.com/farman868/home-soc-wazuh-pfsense-lab",
          external: true
        },
        {
          label: "View Proof of Work (LinkedIn)",
          url: "https://www.linkedin.com/feed/update/urn:li:activity:7519413067089154048/",
          external: true
        }
      ]
    },

    "safeline-waf": {
      title: "SafeLine WAF & DVWA Security Implementation",
      domain: "Application Security",
      type: "Internship Deliverable · Spinnaker Analytics LLC · 2026",
      image: "assets/images/safeline-waf-arch.svg",
      caption: "Reverse-proxy SafeLine WAF in Docker on Ubuntu Server 24.04 inspecting HTTP traffic in front of DVWA.",
      story: [
        {
          label: "Challenge",
          text: "Protect a deliberately vulnerable web application (DVWA) against OWASP Top 10 injection attacks while gaining real-time visibility into incoming HTTP traffic."
        },
        {
          label: "Environment",
          text: "Ubuntu Server 24.04 hosting containerized SafeLine WAF in Docker configured as an HTTP reverse proxy in front of DVWA."
        },
        {
          label: "What I Built",
          text: "Deployed a rule-based SafeLine Web Application Firewall in Docker as a reverse proxy to inspect incoming HTTP traffic, enforce OWASP Top 10 detection rules, and log web requests in real time."
        },
        {
          label: "What I Tested",
          text: "Executed and validated real-time WAF blocking and traffic logging against OWASP Top 10 web attack vectors including SQL Injection (SQLi), Cross-Site Scripting (XSS), and Command Injection."
        },
        {
          label: "Security Concepts",
          text: "Web Application Firewall (WAF) Defense, Reverse Proxy Architecture, Real-Time HTTP Traffic Inspection, and OWASP Top 10 Attack Mitigation."
        },
        {
          label: "Outcome",
          text: "Successfully blocked targeted web exploits in real time and delivered verified documentation as a Cyber Security Intern at Spinnaker Analytics LLC."
        },
        {
          label: "What I Learned",
          text: "Strengthened practical understanding of HTTP-layer request inspection, rule-based filtering, and how WAF controls serve as defense-in-depth alongside secure coding."
        }
      ],
      tools: [
        "SafeLine WAF",
        "Docker",
        "Ubuntu Server 24.04",
        "DVWA",
        "OWASP Top 10"
      ],
      links: [
        {
          label: "View Documentation (GitHub)",
          url: "https://github.com/farman868/safeline-waf-dvwa-implementation",
          external: true
        },
        {
          label: "View Proof of Work (LinkedIn)",
          url: "https://www.linkedin.com/feed/update/urn:li:activity:7522007398593482752/",
          external: true
        }
      ]
    },

    "enterprise-mfa": {
      title: "Enterprise Multi-Factor Authentication (MFA) System",
      domain: "IAM",
      type: "Internship Deliverable · Spinnaker Analytics LLC · 2026",
      image: "assets/images/enterprise-mfa-arch.svg",
      caption: "Enterprise Multi-Factor Authentication workflow enforcing identity verification before granting access to corporate resources.",
      story: [
        {
          label: "Challenge",
          text: "Strengthen corporate access controls beyond single-factor passwords to prevent unauthorized access to enterprise resources."
        },
        {
          label: "Environment",
          text: "Enterprise Identity and Access Management (IAM) deployment built during the Cyber Security internship at Spinnaker Analytics LLC."
        },
        {
          label: "What I Built",
          text: "Implemented an enterprise Multi-Factor Authentication (MFA) workflow enforcing layered identity verification to strengthen access controls over corporate resources."
        },
        {
          label: "What I Tested",
          text: "Tested authentication and access-control behaviour to validate multi-step verification enforcement and prevent unauthorized access attempts."
        },
        {
          label: "Security Concepts",
          text: "Identity & Access Management (IAM), Multi-Factor Authentication (MFA), Access Control Enforcement, and Layered Authentication."
        },
        {
          label: "Outcome",
          text: "Completed and verified as a core cybersecurity deliverable during the Spinnaker Analytics LLC internship."
        },
        {
          label: "What I Learned",
          text: "Built practical grounding in enterprise identity verification workflows and why layered authentication is essential against credential misuse."
        }
      ],
      tools: [
        "Enterprise MFA",
        "Identity & Access Management (IAM)",
        "Access Control Enforcement"
      ],
      links: [
        {
          label: "View Documentation (GitHub)",
          url: "https://github.com/farman868/MFA-",
          external: true
        },
        {
          label: "View Proof of Work (LinkedIn)",
          url: "https://www.linkedin.com/feed/update/urn:li:activity:7532077915921084416/",
          external: true
        }
      ]
    }
  };

  /* ================= FOOTER YEAR ================= */
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ================= MOBILE NAVIGATION ================= */
  const navToggle = document.querySelector(".nav-toggle");
  const primaryNav = document.getElementById("primary-nav");

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", function () {
      const isOpen = primaryNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    primaryNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        primaryNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ================= MULTI-DOMAIN PROJECT FILTERING ================= */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const selected = button.getAttribute("data-filter");

      filterButtons.forEach(function (btn) {
        const active = btn === button;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });

      projectCards.forEach(function (card) {
        const domainList = (card.getAttribute("data-domains") || "").split(/\s+/);
        const shouldShow = selected === "all" || domainList.includes(selected);
        card.hidden = !shouldShow;
      });
    });
  });

  /* ================= ACCESSIBLE CASE STUDY MODAL ================= */
  const modal = document.getElementById("project-modal");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const modalDomain = document.getElementById("modal-domain");
  const modalType = document.getElementById("modal-type");
  const modalTitle = document.getElementById("modal-title");
  const modalImage = document.getElementById("modal-image");
  const modalCaption = document.getElementById("modal-caption");
  const modalStory = document.getElementById("modal-story");
  const modalTools = document.getElementById("modal-tools");
  const modalLinks = document.getElementById("modal-links");

  let lastFocusedTrigger = null;

  function openProjectModal(projectId, triggerEl) {
    const project = PROJECTS[projectId];
    if (!project || !modal) return;

    lastFocusedTrigger = triggerEl || document.activeElement;

    modalDomain.textContent = project.domain;
    modalType.textContent = project.type;
    modalTitle.textContent = project.title;

    modalImage.src = project.image;
    modalImage.alt = project.title + " architecture diagram";
    modalCaption.textContent = project.caption;

    modalStory.textContent = "";
    project.story.forEach(function (item) {
      const block = document.createElement("section");
      block.className = "story-block";

      const heading = document.createElement("h3");
      heading.textContent = item.label;

      const body = document.createElement("p");
      body.textContent = item.text;

      block.appendChild(heading);
      block.appendChild(body);
      modalStory.appendChild(block);
    });

    modalTools.textContent = "";
    project.tools.forEach(function (tool) {
      const li = document.createElement("li");
      li.textContent = tool;
      modalTools.appendChild(li);
    });

    modalLinks.textContent = "";
    project.links.forEach(function (linkObj) {
      const anchor = document.createElement("a");
      anchor.className = "btn btn-secondary btn-sm";
      anchor.href = linkObj.url;
      anchor.textContent = linkObj.label;
      if (linkObj.external) {
        anchor.target = "_blank";
        anchor.rel = "noopener noreferrer";
      }
      modalLinks.appendChild(anchor);
    });

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalCloseBtn.focus();
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
    }
  }

  document.querySelectorAll("[data-project-id]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const id = btn.getAttribute("data-project-id");
      openProjectModal(id, btn);
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeProjectModal);
  }

  if (modal) {
    modal.addEventListener("click", function (event) {
      if (event.target === modal) {
        closeProjectModal();
      }
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeProjectModal();
    }
  });
})();
