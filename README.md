# Mohammed Farman — Cybersecurity Portfolio

A clean, accessible, recruiter-friendly **static portfolio website** built with plain **HTML, CSS, and vanilla JavaScript** — no frameworks, no build tools, no databases, no cookies, no trackers, and no external third-party scripts or fonts.

Every claim on the site is grounded strictly in Mohammed Farman's resume and verified internship/diploma documents.

---

## Project Structure

```text
cybersecurity-portfolio/
├── index.html          # Main page layout, bio, skills, experience, credentials, contact
├── css/
│   └── styles.css      # Dark-neutral responsive theme, typography, accessibility styles
├── js/
│   └── script.js       # Project data array, domain filters, accessible modal, copy-email button
├── assets/
│   ├── README.md       # Guidance for redacted resume PDF and screenshots
│   └── (add Mohammed-Farman-Resume.pdf and screenshots here)
└── README.md           # This guide
```

---

## How to Run Locally

Because there are no dependencies or build steps, you have two easy options:

1. **Simplest:** Double-click `index.html` to open it in your browser.
2. **Recommended (closer to real hosting):** Run a quick local static server in this folder:
   - With **VS Code**: Install the *Live Server* extension, right-click `index.html`, and click **Open with Live Server**.
   - With **Python**: Open a terminal in this folder and run:
     ```bash
     python -m http.server 8000
     ```
     Then visit `http://localhost:8000`.

---

## How to Update Your Portfolio

Open the files in any text editor (such as VS Code or Notepad++). Each major section has clear comment banners.

### 1. Update Your Name, Headline, About Me, and Contact Details
Open `index.html` and search for these comment headings:
- `SEO & SOCIAL PREVIEW METADATA` — page `<title>` and description
- `HERO SECTION (MY NAME & HEADLINE)` — your name, headline, intro, and buttons
- `ABOUT ME SECTION` — the two About paragraphs and three focus cards
- `CONTACT / CONNECT SECTION` — email, phone, LinkedIn, and GitHub links

> **Privacy reminder:** If you later prefer not to display your phone number publicly, delete the `<li class="contact-item">` block marked `<!-- PHONE -->` in `index.html`.

### 2. Add or Update a Cybersecurity Project
Open `js/script.js` and find the `PROJECTS` array near the top.
- To **fill in missing details** on an existing project, edit fields such as `whatITested`, `whatILearned`, and the `links` object:
  ```js
  links: {
    github: "https://github.com/farman868/your-repo-name",
    linkedinPost: "https://www.linkedin.com/posts/your-proof-post",
    demo: "https://youtu.be/your-video-id",
    docs: ""
  }
  ```
  Any link left as `""` stays cleanly hidden — no broken buttons will appear.
- To **add a new project**, copy one of the `{ ... }` blocks inside `PROJECTS`, paste it at the bottom after a comma, and update its fields (`id`, `title`, `context`, `year`, `categories`, `summary`, `techTags`, etc.).
- Valid `categories` values matching the filter buttons are: `"soc"`, `"devsecops"`, `"websec"`, `"iam"`.

### 3. Update Skills
Open `index.html` and search for `SKILLS SECTION`. Add or remove `<li class="tag">Tool Name</li>` items inside the matching category card.
- Remove the `tag-muted` class and `*` once you add public lab evidence for a tool (such as Kali Linux, WAPT, Apache2, Java, or MySQL).
- Avoid adding percentage bars or self-rated skill scores.

### 4. Add Certifications or Diplomas
Open `index.html` and search for `EDUCATION & CERTIFICATIONS SECTION`.
- Copy a `<article class="cred-card">...</article>` block inside **Diplomas & Certificates**.
- Keep completed industry certifications separate from diplomas of completion or certificates of participation.
- If you begin studying for a certification later (e.g., CompTIA Security+ or BTL1), add a separate **Currently Studying / In Progress** heading so it is never confused with completed credentials.

### 5. Add Your Redacted Resume & Replace Images
- **Resume PDF:** Export a **redacted** copy of your resume (no USN, home street address, date of birth, or ID numbers) and save it as:
  ```text
  assets/Mohammed-Farman-Resume.pdf
  ```
  The **Resume (PDF)** button in the hero section already points to this exact path.
- **Screenshots / Diagrams:** Put sanitised PNG/JPG images inside `assets/`. Remember to blur or crop out private IPs, tokens, passwords, or confidential employer information.
- **Optional icon / favicon:** You can drop a `favicon.svg` into `assets/` and add `<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">` inside `<head>` in `index.html`.

### 6. Update Social Links
Update your GitHub and LinkedIn URLs in two places inside `index.html`:
- `HERO ACTION BUTTONS`
- `CONTACT / CONNECT SECTION`

External links already use `target="_blank" rel="noopener noreferrer"` for safety.

---

## How to Publish Online for Free (GitHub Pages)

Since you already have `https://github.com/farman868`, you can host this site for free at `https://farman868.github.io`:

1. Create or open your repository named **`farman868.github.io`** on GitHub (back up any old files first if it already exists).
2. Upload all files and folders from `cybersecurity-portfolio/` (`index.html`, `css/`, `js/`, `assets/`, `README.md`) to the root of the repository.
3. Open **Settings → Pages** in GitHub.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**, branch **`main`**, folder **`/ (root)`**, and click **Save**.
5. After 1–2 minutes, your live portfolio will be available at `https://farman868.github.io`.

> Alternatively, you can drag-and-drop this folder into **Cloudflare Pages** or **Netlify Drop** for free static hosting.

---

## Security & Privacy Practices Used
- Zero trackers, analytics, ads, or cookies
- Zero external CDNs or third-party scripts (system fonts only)
- Dynamic project content is rendered safely via `textContent` / DOM nodes (avoiding raw HTML string injection)
- External links open with `rel="noopener noreferrer"` and validate `http://` / `https://` URLs
- Strict `referrer` meta policy (`strict-origin-when-cross-origin`)
- No backend forms or API keys

---

## Information Still Recommended to Add Later
- Redacted resume PDF at `assets/Mohammed-Farman-Resume.pdf`
- Personal `whatILearned` reflection for the Unified Home SOC & Automated DevSecOps Lab (in `js/script.js`)
- Optional crop/blur of personal home-lab device names/MACs inside `assets/screenshots/soc-grafana-dashboard.png`
- Optional video walkthrough link or screenshots for the SafeLine WAF and Enterprise MFA projects
- Ensure the `farman868/MFA-` repository badge link inside your report `.docx` points to your own GitHub account rather than another repo path
