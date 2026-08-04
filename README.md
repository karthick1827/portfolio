# Karthick N | Creative Dark-Themed Interactive Portfolio

A premium, state-of-the-art interactive digital portfolio built for **Karthick N**, designed around a futuristic cyber-dark aesthetic. It showcases software development capabilities, data analytics proficiencies, academic projects, and professional certifications with highly responsive design, micro-animations, and dynamic visual components.

---

## 🌟 Interactive Features & Design Systems

1. **System Decryption Preloader (`system_init.sh`)**
   - Implements a retro cyberpunk console loading sequence upon page entry.
   - Outputs pseudo-decryption script logs matching the profile, fills a glowing loading bar, displays a successful `ACCESS GRANTED` confirmation, and transitions elegantly into the main canvas.

2. **Interactive 2D Canvas Particle Network**
   - High-performance, responsive HTML5 canvas rendering ~65 nodes in a matrix.
   - Connected by floating digital bounds that dynamically draw links when dots are near, with real-time push-pull physics based on user mouse coordinates.

3. **3D Orbiting Tech-Stack Sphere**
   - An eye-catching hero element utilizing pure CSS 3D perspectives.
   - Features rotating circular rings with orbiting skill badges representing **Python, SQL, AWS, QA Testing, and Power BI** that remain upright as they rotate.

4. **Interactive Manual QA testing Simulator (Brandwaves Internship)**
   - A highly customized interactive dashboard simulating Karthick's QA Testing Internship at Brandwaves.
   - Displays real-time source code (python authorization logic) containing flaws.
   - Users can trigger manual validation tests (Empty fields bypasses, SQL injections) to execute logs in an integrated command console panel and watch identified bugs log dynamically.

5. **Academic Project Modals**
   - Seamless, modal sheets detailing deep hardware specifications and mechanism layers for:
     - **Hospital Sanitizer Robot** (Microcontrollers, autonomous obstacle navigation, UV-C tubes, and atomized chemical pumps).
     - **Smart Umbrella** (Micro-servos, TiO2 UPF 50+ canopy, retroreflective radium boundaries, and handle-integrated battery arrays).

6. **Glassmorphism Contact Form & Secret Local Inbox Database**
   - A stunning glass contact card with smooth floating labels.
   - Executes structural validation checks (regex email checks, required inputs) with shaking red warning alerts.
   - On successful send, it fires a dynamic flying paper-airplane success animation.
   - **Secret Inbox Panel**: Submissions are serialized and saved inside `localStorage` in the browser. You can click the **Toggle Submissions View (Admin Panel)** folder below the card to view, read, and delete submissions in real-time.

---

## 🛠️ Technology Stack & CDNs

* **Structure**: Semantic HTML5 markup, optimized for search engines (SEO title tags and descriptions).
* **Styling**: Vanilla CSS3, designed without bulky utilities to ensure fast page loads, employing glassmorphism filters, keyframes, HSL glow colors, and media queries.
* **Logic**: Vanilla Javascript, housing particle algorithms, form managers, simulator components, and DOM handlers.
* **CDNs Integrated**:
  * **GSAP (GreenSock Animation Platform)**: Standard for premium web micro-interactions.
  * **Lucide Icons**: Modern, crisp open-source SVG vector icons.
  * **Google Fonts**: Modern, premium typography ("Space Grotesk" & "Plus Jakarta Sans" for tech aesthetics, "Fira Code" for terminal sections).

---

## 🚀 How to Launch & Experience

This project has been engineered to run **zero-dependency** locally with no heavy build systems (`npm install`) required!

### Method 1: Instant Browser Launch
1. Open the folder: `C:\Users\karthick N\portfolio\`
2. Double-click on `index.html`.
3. It will open instantly in your default web browser (Chrome, Edge, Firefox, Opera).

### Method 2: Running a Lightweight Web Server
For optimal performance of canvas layers and local-storage modules, you can launch a local web server:

**Using Python:**
1. Open PowerShell/Terminal in the directory.
2. Run:
   ```bash
   python -m http.server 8000
   ```
3. Open your browser and navigate to: [http://localhost:8000](http://localhost:8000)

**Using Node.js:**
1. If you have `http-server` or `live-server` installed, run:
   ```bash
   npx live-server
   ```
2. Navigate to the port displayed.
