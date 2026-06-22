# APEX CAPITAL — High-Frequency Trading Landing Page

An ultra-performance, highly interactive landing page for **Apex Capital**—a leading High-Frequency Trading (HFT) firm. The page utilizes a state-of-the-art dark-themed "Signal & Void" design system built with Next.js, Tailwind CSS, Three.js, GSAP, and D3.js.

### 🌐 Live Deployment
**Production Link:** [https://main.d1yuxj39z40zcr.amplifyapp.com/](https://main.d1yuxj39z40zcr.amplifyapp.com/)

---

## 🚀 Key Features

1. **Global 3D Constellation Background**: 
   - Powered by a performant, zero-garbage-collection Three.js particle constellation.
   - Smooth mouse parallax and camera descent linked to scroll position.
2. **Live Order Book Dashboard**:
   - Real-time simulation of market bid/ask logs updating dynamically every 80-200ms with flashing glow cells.
3. **Interactive Stats & Latency Metric**:
   - Animated metrics showing custom ticker counters and fluctuating server latency.
4. **Strategies 3D Tilt Grid**:
   - Features 3D tilt hover effects (Vanilla Tilt) with live canvas sparkline loops drawing ticker performance.
5. **D3.js Performance Chart**:
   - An interactive returns graph with GSAP line-drawing transitions and mouse-over tooltips.
6. **Timeline Visualizer**:
   - SVG timeline path displaying order routing path steps (Equinix LD4 -> NY4 -> TY3) with interactive playback triggers.

---

## 🛠️ Stack & Technology

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **3D Graphics**: Three.js
- **Animations**: GSAP (GreenSock Animation Platform)
- **Data Visualization**: D3.js
- **Typography**: Google Fonts (Space Grotesk & Orbitron)

---

## 💻 Local Development

### 1. Install Dependencies
```bash
npm install
```

### 2. Run the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the local build.

---

## 📦 Deployment on AWS Amplify

This application is deployed and hosted on **AWS Amplify** with automated CI/CD pipelines connected directly to the GitHub repository:

- **Repository**: [Shubhamsah27/HFT-Landing-Page](https://github.com/Shubhamsah27/HFT-Landing-Page)
- **Automatic Builds**: Push changes to the `main` branch, and the build container will build and deploy the update in under 2 minutes.
