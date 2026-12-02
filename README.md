# 🏍️ Honda CG 125 & CD 70 Bike Lights Store

Official e-commerce website for **Honda CG 125 & CD 70 Bike Lights** featuring authentic **Yadgar High-Reflector** and **HWN Genuine Assemblies**.

- **Proprietor & Helpline:** Muhammad Nadeem (`0300-812562`)
- **Order WhatsApp:** `0328-8480365`
- **Delivery:** All Pakistan Cash on Delivery (COD)

---

## 🚀 Key Features

1. **Interactive Light Simulator:** Test crystal headlight beam, Yadgar Ruby Red / Sapphire Blue / Diamond Clear backlight lens glow, and 5-pulse brake strobe flasher in real-time.
2. **Product Catalog & Dynamic Filtering:** Filter by CG-125, CD-70, Back Light Assemblies, Replacement Covers, Headlights, LED Bulbs & Combo Deals.
3. **Shopping Cart & Checkout:** Persistent client-side cart (`localStorage`) with subtotal calculation, free shipping threshold (Rs. 2,000+), and COD checkout modal.
4. **WhatsApp Instant Ordering:** Direct pre-formatted WhatsApp order messaging with automated order summary and customer details.
5. **Photo Zoom Lightbox:** High-resolution zoom view for authentic product stock photography.
6. **100% Responsive:** Optimized for all screen sizes from mobile smartphones to ultra-wide desktop monitors.

---

## 📁 Project Structure

```text
myfirstwebsite/
├── index.html        # Main homepage entry point
├── style.css         # Modern automotive dark-mode design system & responsive styling
├── app.js            # Interactive store logic, cart, simulator, & checkout handlers
├── favicon.svg       # SVG store badge icon
├── vercel.json       # Vercel deployment configuration (headers, caching, clean URLs)
├── package.json      # Project metadata and local preview scripts
├── .gitignore        # Files ignored by Git
├── README.md         # Documentation & deployment guide
└── assets/           # Original product stock photography
    ├── combo_set.jpg
    ├── headlight_lens.jpg
    ├── hwn_cg125_red_backlight.jpg
    ├── led_flasher_bulb.jpg
    ├── led_headlight_bulb.jpg
    ├── yadgar_backlight.jpg
    ├── yadgar_backlight_cover_red.jpg
    ├── yadgar_cd70_blue_assy.jpg
    ├── yadgar_cd70_clear_assy.jpg
    └── yadgar_cg125_red_assy.jpg
```

---

## 🌐 Deploying to Vercel via GitHub (Step-by-Step)

### Step 1: Initialize Git and Push to GitHub

Open **PowerShell** or **Git Bash** in the project directory:

```bash
cd "C:\Users\madiha\Desktop\myfirstwebsite"

# 1. Initialize git
git init

# 2. Add all files
git add .

# 3. Create first commit
git commit -m "Initial commit - Honda 125 Bike Lights Store"

# 4. Create a new repository on https://github.com/new (e.g. named 'honda-125-bike-lights')

# 5. Link and push to GitHub (replace YOUR_USERNAME and REPO_NAME with yours)
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/honda-125-bike-lights.git
git push -u origin main
```

### Step 2: Deploy on Vercel

1. Go to **[vercel.com](https://vercel.com)** and log in with your GitHub account.
2. Click **"Add New..."** → **"Project"**.
3. Under **"Import Git Repository"**, locate your repository (`honda-125-bike-lights`) and click **"Import"**.
4. In the Project Configuration:
   - **Framework Preset:** Select **"Other"** (Static HTML/CSS/JS).
   - **Root Directory:** `./` (Leave as default).
   - **Build Command:** Leave empty.
   - **Output Directory:** Leave empty.
5. Click **"Deploy"**.
6. Within a few seconds, Vercel will provide your live URL (e.g., `https://honda-125-bike-lights.vercel.app`)! 🎉
"# my-first-website" 
