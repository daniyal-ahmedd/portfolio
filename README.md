# Minimalist Developer Portfolio

A sleek, minimalist, functional developer portfolio website built with **Vite + React + TypeScript + Tailwind CSS + Lucide Icons**.

Key highlights:
- 🎨 **Minimalist Clean Theme**: High-contrast light and dark themes with smooth transitions.
- ⚡ **Host-Agnostic Architecture**: Builds to a single static `dist/` directory, ready to deploy anywhere without changing source code.
- 📝 **Centralized Data Management**: Edit all text, bio, experience timeline, projects, skills, and links in a single typed file (`src/data/portfolioData.ts`).
- 📱 **Fully Responsive**: Optimized for desktop, tablet, and mobile devices with interactive drawer navigation.
- 🚀 **Automated GitHub Pages CI/CD**: Pre-configured GitHub Actions workflow (`.github/workflows/deploy.yml`).

---

## 🛠️ Quick Start

### 1. Prerequisites
Ensure you have **Node.js** (v18 or higher) and `npm` installed.

### 2. Installation & Running Locally
```bash
# Install dependencies
npm install

# Start local dev server with HMR
npm run dev
```

Open your browser at `http://localhost:5173`.

### 3. Production Build
```bash
npm run build
```
The optimized production bundle will be output to the `dist/` directory.

---

## ✏️ Customizing Your Content

All content in this portfolio is managed from a single, strongly-typed configuration file:

📁 **`src/data/portfolioData.ts`**

In this file, you can easily modify:
- **Bio**: Name, title, headline, location, social links, resume link, availability status.
- **Experience**: Companies, roles, employment dates, key accomplishment bullet points, skill tags.
- **Projects**: Project title, descriptions, category (`Web`, `AI/ML`, `Mobile`, `Tools`), GitHub & Live Demo links.
- **Skills**: Skill categories and technical competencies with proficiency levels.
- **Contact Info**: Direct email, location, response time window.

---

## 🌐 Deploying to Hosting Providers (Host-Agnostic)

### 1. GitHub Pages (Standard `username.github.io`)
This repository includes an automated GitHub Actions deployment workflow.
1. Push your code to your GitHub repository's `main` branch.
2. In GitHub, go to **Settings > Pages**.
3. Under **Build and deployment > Source**, choose **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` will automatically build and publish your site upon every push to `main`.

#### 🚀 Adding a Custom Domain Later
When you get a custom domain (e.g. `daniyahmed.com`):
1. Add a file named `CNAME` in the `public/` directory containing your domain name (e.g. `daniyahmed.com`).
2. Point your domain's DNS `A` records to GitHub Pages IPs (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) or set up a `CNAME` record.

---

### 2. Traditional Web Hosts (Hostinger / cPanel / Shared Hosting)
1. Run `npm run build` locally or via your CI tool.
2. Log into Hostinger File Manager or cPanel.
3. Upload all contents inside the output `dist/` directory directly to your root web folder (`public_html`).

---

### 3. Google Cloud Platform (GCP)
- **GCP Storage Bucket + Cloud CDN**:
  ```bash
  npm run build
  gcloud storage rsync -r dist/ gs://your-bucket-name
  ```
- **Firebase Hosting**:
  Create `firebase.json` with `"public": "dist"` and run `firebase deploy`.

---

### 4. Vercel / Netlify
- Import your repository into Vercel or Netlify.
- Set Build Command to `npm run build`.
- Set Output Directory to `dist`.

---

## 📁 Project Structure

```
portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml          # Automated GitHub Pages CI/CD
├── public/
│   └── favicon.svg             # SVG favicon
├── src/
│   ├── components/
│   │   ├── Navbar.tsx          # Navigation header with dark mode toggle & drawer
│   │   ├── Hero.tsx            # Headline, bio summary & CTAs
│   │   ├── About.tsx           # About bio & vertical experience timeline
│   │   ├── Projects.tsx        # Filterable project cards grid
│   │   ├── Skills.tsx          # Categorized skills matrix
│   │   ├── Contact.tsx         # Functional contact form + direct links
│   │   └── Footer.tsx          # Copyright & Back-to-Top scroll
│   ├── context/
│   │   └── ThemeContext.tsx    # Typed Dark/Light mode theme provider
│   ├── data/
│   │   └── portfolioData.ts    # Centralized single data file for all user content
│   ├── types/
│   │   └── portfolio.ts        # TypeScript data interfaces
│   ├── App.tsx                 # Main layout shell
│   ├── main.tsx                # Entry point
│   ├── index.css               # Tailwind CSS & custom scrollbar styles
│   └── vite-env.d.ts           # Vite TypeScript declarations
├── index.html                  # SEO-optimized HTML template
├── vite.config.ts              # Vite configuration (base: '/')
├── tsconfig.json               # TypeScript configuration
└── README.md                   # Setup & deployment guide
```
