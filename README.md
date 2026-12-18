# PranaVeda Ayurveda Vaidyasala & Hospital (Kerala)

Static website for a Kerala Ayurveda Hospital & Panchakarma Centre, built for direct hosting on **GitHub Pages** (`hosted in git website`).

## Kerala Ayurveda Website References Used
- **Kottakkal Arya Vaidya Sala (AVS)** (`https://www.aryavaidyasala.com`) — Classical clinical Ayurveda, inpatient wards, and in-house medicine lineage.
- **Vaidyaratnam Oushadhasala** (`https://vaidyaratnammooss.com`) — *Ashtavaidya* heritage, NABH-aligned clinical trust, and nursing home architecture.
- **Somatheeram Ayurveda Village** (`https://www.somatheeram.in`) — Medical Panchakarma blended with serene Kerala residential healing stays.
- **Kairali Ayurvedic Healing Village** (`https://www.kairali.com`) — Structured wellness/detox packages and resident physician consultation flows.

## Features
- **Hero & Trust Indicators**: *Nalukettu* courtyard hero, clinical stats, and dual consultation/package CTAs.
- **Interactive Panchakarma Explorer**: Tabs for *Vamana*, *Virechana*, *Basti*, *Nasya*, and *Raktamokshana* plus *Purva*, *Pradhana*, and *Paschat Karma*.
- **Filterable Treatments & Packages**: Ailment-based therapy filter (*Spine & Joints*, *Detox*, *Stress & Sleep*, *Skin & Metabolic*) and residential healing packages that pre-fill the booking form.
- **Prakriti (Dosha) Self-Assessment Quiz**: 5-question interactive quiz estimating *Vata / Pitta / Kapha* tendencies with Kerala therapy tips.
- **Lightbox Sanctuary Gallery & Consultation Form**: Local generated imagery in `assets/images/`, FAQ accordion, and WhatsApp/email booking preparation.

## Host on GitHub Pages
1. Create a new repository on GitHub (for example `ayurveda-hospital` under your `sevendreamzone1` / `sarath0024@gmail.com` account).
2. Add the remote and push `main`:
   ```powershell
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
3. In your GitHub repository, open **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions** (the included `.github/workflows/deploy-pages.yml` deploys automatically on push to `main`).
4. Your site will be live at `https://<your-username>.github.io/<your-repo>/`.
