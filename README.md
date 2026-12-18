# Mohammed Farman — Entry-Level L1 SOC Analyst Portfolio

A static, recruiter-focused cybersecurity portfolio aligned with L1 SOC Analyst hiring standards—built with **semantic HTML, modern CSS, and vanilla JavaScript** (zero frameworks, zero external CDNs, zero trackers, and a strict Content Security Policy).

Live URL: `https://farman868.github.io/`

## Project Structure

```text
farman868.github.io/
├── index.html                        # Main page aligned with L1 SOC Analyst resume
├── css/
│   └── styles.css                    # Dark-neutral, accessible, responsive stylesheet
├── js/
│   └── script.js                     # Case study data, multi-domain filtering, accessible modal
├── assets/
│   ├── docs/                         # Place Mohammed_Farman_L1_SOC_Analyst_Resume.pdf here
│   ├── images/
│   │   ├── soc-devsecops-arch.svg    # Unified Home SOC & DevSecOps architecture diagram
│   │   ├── safeline-waf-arch.svg     # SafeLine WAF & DVWA reverse-proxy diagram
│   │   └── enterprise-mfa-arch.svg   # Enterprise MFA workflow diagram
│   └── README.txt                    # Asset replacement instructions
└── README.md                         # Setup and deployment guide
```

## Before Pushing to GitHub

1. Extract this ZIP directly into `E:\farman868.github.io\`.
2. Copy `Mohammed_Farman_L1_SOC_Analyst_Resume.pdf` into `E:\farman868.github.io\assets\docs\`.
3. Double-click `index.html` to preview locally in Chrome or Edge.

## Publish to GitHub Pages (`farman868.github.io`)

From `E:\farman868.github.io` (confirm `dir` shows `index.html` directly inside this folder):

```cmd
git init -b main
git add .
git commit -m "Deploy L1 SOC Analyst portfolio v3"
git remote add origin https://github.com/farman868/farman868.github.io.git
git push -u origin main
```

Then open **Settings -> Pages** on GitHub, set Source to **Deploy from a branch** (`main` / `/ (root)`), and save.
