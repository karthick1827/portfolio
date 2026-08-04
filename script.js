// Initialize Lucide Icons
document.addEventListener("DOMContentLoaded", () => {
    if (window.lucide) {
        window.lucide.createIcons();
    }
    
    // Trigger Preloader Startup
    startPreloaderSequence();
    
    // Initialize Particles Background
    initParticleCanvas();
    
    // Initialize Scroll Reveal
    initScrollReveal();
    
    // Initialize Typing Effect
    initTypingEffect();

    // Initialize Project Modal Specs
    initProjectModals();

    // Initialize Certificate Image Lightbox
    initCertModal();

    // Initialize Contact Form & Local Storage Inbox
    initContactForm();
});

/* ==========================================
   1. SYSTEM PRELOADER STARTUP
   ========================================== */
function startPreloaderSequence() {
    const preloader = document.getElementById("preloader");
    const line1 = document.querySelector(".typed-text-1");
    const line2 = document.querySelector(".typed-text-2");
    const line3 = document.querySelector(".typed-text-3");
    const progressContainer = document.querySelector(".terminal-progress-container");
    const progressBar = document.querySelector(".terminal-progress-bar");
    const accessGranted = document.getElementById("access-granted");
    
    // Typewriter simulation helper
    function typeText(element, text, speed) {
        return new Promise(resolve => {
            let i = 0;
            element.textContent = "";
            const interval = setInterval(() => {
                element.textContent += text.charAt(i);
                i++;
                if (i >= text.length) {
                    clearInterval(interval);
                    resolve();
                }
            }, speed);
        });
    }

    // Sequence chain
    setTimeout(async () => {
        await typeText(line1, "sh system_init.sh", 40);
        await new Promise(r => setTimeout(r, 200));
        
        await typeText(line2, "connecting to karthick_n.profile... status: 200 OK", 30);
        await new Promise(r => setTimeout(r, 200));
        
        await typeText(line3, "decrypting credentials & academic projects...", 25);
        await new Promise(r => setTimeout(r, 100));
        
        // Show progress bar
        progressContainer.style.display = "block";
        let progress = 0;
        const progressInterval = setInterval(() => {
            progress += Math.floor(Math.random() * 8) + 4;
            if (progress >= 100) {
                progress = 100;
                clearInterval(progressInterval);
                
                // Show access granted
                progressBar.style.width = "100%";
                accessGranted.style.display = "block";
                
                // Slide out preloader
                setTimeout(() => {
                    gsap.to(preloader, {
                        y: "-100%",
                        opacity: 0,
                        duration: 1.1,
                        ease: "power4.inOut",
                        onComplete: () => {
                            preloader.style.display = "none";
                            // Trigger Hero Animations
                            triggerHeroAnimations();
                        }
                    });
                }, 800);
            } else {
                progressBar.style.width = `${progress}%`;
            }
        }, 80);
        
    }, 500);
}

// GSAP Hero Entry Animation
function triggerHeroAnimations() {
    gsap.from(".hero-fade-in", {
        opacity: 0,
        y: 40,
        stagger: 0.15,
        duration: 1.2,
        ease: "power3.out"
    });
}

/* ==========================================
   2. INTERACTIVE CANVAS PARTICLES
   ========================================== */
function initParticleCanvas() {
    const canvas = document.getElementById("particle-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    
    let particlesArray = [];
    let mouse = {
        x: null,
        y: null,
        radius: 120
    };
    
    // Handle Window Resize
    function setSize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    setSize();
    window.addEventListener("resize", setSize);
    
    // Track Mouse
    window.addEventListener("mousemove", (event) => {
        mouse.x = event.x;
        mouse.y = event.y;
    });
    
    // Clear Mouse when it leaves screen
    window.addEventListener("mouseleave", () => {
        mouse.x = null;
        mouse.y = null;
    });
    
    // Particle Blueprints
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 0.45;
            this.vy = (Math.random() - 0.5) * 0.45;
            this.size = Math.random() * 2 + 1;
        }
        
        draw() {
            ctx.fillStyle = "rgba(6, 182, 212, 0.4)";
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.closePath();
            ctx.fill();
        }
        
        update() {
            // Screen edge check
            if (this.x > canvas.width || this.x < 0) this.vx = -this.vx;
            if (this.y > canvas.height || this.y < 0) this.vy = -this.vy;
            
            // Move particles
            this.x += this.vx;
            this.y += this.vy;
            
            // Mouse push/pull physics
            if (mouse.x != null && mouse.y != null) {
                let dx = mouse.x - this.x;
                let dy = mouse.y - this.y;
                let distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < mouse.radius) {
                    let force = (mouse.radius - distance) / mouse.radius;
                    let directionX = dx / distance;
                    let directionY = dy / distance;
                    this.x -= directionX * force * 1.5;
                    this.y -= directionY * force * 1.5;
                }
            }
        }
    }
    
    // Populate Network
    function init() {
        particlesArray = [];
        const numParticles = Math.min(65, Math.floor((canvas.width * canvas.height) / 18000));
        for (let i = 0; i < numParticles; i++) {
            particlesArray.push(new Particle());
        }
    }
    init();
    window.addEventListener("resize", init);
    
    // Draw lines between near particles
    function connect() {
        let maxDistance = 110;
        for (let a = 0; a < particlesArray.length; a++) {
            for (let b = a; b < particlesArray.length; b++) {
                let dx = particlesArray[a].x - particlesArray[b].x;
                let dy = particlesArray[a].y - particlesArray[b].y;
                let distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < maxDistance) {
                    let alpha = (maxDistance - distance) / maxDistance * 0.18;
                    ctx.strokeStyle = `rgba(168, 85, 247, ${alpha})`; // purple connection
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                    ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                    ctx.stroke();
                }
            }
        }
    }
    
    // Loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particlesArray.forEach(p => {
            p.update();
            p.draw();
        });
        
        connect();
        requestAnimationFrame(animate);
    }
    animate();
}

/* ==========================================
   3. CINEMATIC SCROLL REVEAL OBSERVER
   ========================================== */
function initScrollReveal() {
    const revealedElements = document.querySelectorAll("[data-reveal]");
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("reveal-active");
                // Optional: Stop observing once revealed
                // revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: "0px 0px -50px 0px"
    });
    
    revealedElements.forEach(el => revealObserver.observe(el));
    
    // Header Blur Scrolled Effect
    const navbar = document.querySelector(".navbar");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    // Mobile Navbar Drawer toggles
    const burgerBtn = document.querySelector(".mobile-nav-toggle");
    const drawerCloseBtn = document.querySelector(".mobile-drawer-close");
    const drawer = document.querySelector(".mobile-drawer");
    const drawerLinks = document.querySelectorAll(".mobile-link");

    burgerBtn.addEventListener("click", () => {
        drawer.classList.add("open");
    });

    drawerCloseBtn.addEventListener("click", () => {
        drawer.classList.remove("open");
    });

    drawerLinks.forEach(link => {
        link.addEventListener("click", () => {
            drawer.classList.remove("open");
        });
    });
}

/* ==========================================
   4. HERO PROFILE TYPEWRITER EFFECT
   ========================================== */
function initTypingEffect() {
    const roles = ["Full Stack Developer", "React & Next.js Developer", "Node.js Developer", "Software Engineer Trainee"];
    const target = document.querySelector(".typing-roles");
    if (!target) return;
    
    let currentRoleIdx = 0;
    let currentCharIdx = 0;
    let isDeleting = false;
    let typeSpeed = 100;
    
    function loop() {
        const fullRoleText = roles[currentRoleIdx];
        
        if (isDeleting) {
            target.textContent = fullRoleText.substring(0, currentCharIdx - 1);
            currentCharIdx--;
            typeSpeed = 40;
        } else {
            target.textContent = fullRoleText.substring(0, currentCharIdx + 1);
            currentCharIdx++;
            typeSpeed = 120;
        }
        
        if (!isDeleting && currentCharIdx === fullRoleText.length) {
            // Stay on role briefly
            isDeleting = true;
            typeSpeed = 2200; // Pause at the end
        } else if (isDeleting && currentCharIdx === 0) {
            isDeleting = false;
            // Go to next role
            currentRoleIdx = (currentRoleIdx + 1) % roles.length;
            typeSpeed = 500; // Pause before typing next
        }
        
        setTimeout(loop, typeSpeed);
    }
    
    loop();
}

/* ==========================================
   5. CERTIFICATE IMAGE LIGHTBOX
   ========================================== */
function initCertModal() {
    const modal = document.getElementById("cert-modal");
    const modalImg = document.getElementById("cert-modal-image");
    if (!modal) return;

    window.openCertModal = function (src) {
        // PDFs can't render in an <img>, so just open them in a new tab.
        if (src.toLowerCase().endsWith(".pdf")) {
            window.open(src, "_blank");
            return;
        }
        modalImg.src = src;
        modal.style.display = "flex";
        document.body.style.overflow = "hidden";
    };

    window.closeCertModal = function () {
        modal.style.display = "none";
        modalImg.src = "";
        document.body.style.overflow = "auto";
    };

    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            closeCertModal();
        }
    });
}

/* ==========================================
   6. PROJECT MODALS AND SPECIFICATION SHEETS
   ========================================== */
const projectSpecs = {
    gradientnexus: {
        title: "Gradient Nexus",
        date: "Personal Project, 2026",
        desc: "A centralized web platform for property managers and building owners to onboard, monitor, and control smart Gradient climate (HVAC/heat pump) units across properties, buildings, and zones.",
        specs: [
            { icon: "lock", key: "Authentication", val: "JWT-based auth with bcrypt password hashing, guarding login/register flows." },
            { icon: "layout-dashboard", key: "Dashboards", val: "Dashboard, Usage and Alarms views built with Recharts for at-a-glance monitoring." },
            { icon: "boxes", key: "Full CRUD", val: "Properties, Buildings, Zones and Units management, plus a guided unit-configuration flow." },
            { icon: "server", key: "Backend", val: "Node.js + Express 5 REST API backed by SQLite (better-sqlite3)." },
            { icon: "moon", key: "Frontend", val: "React 19 + React Router single-page app with dark mode and account/profile management." }
        ]
    },
    sanitizer: {
        title: "Hospital Sanitizer Robot",
        date: "March 2024 - May 2024",
        desc: "An advanced mechatronic solution built to automate the decontamination of critical hospital areas, eliminating infection transmission vectors through dynamic automation.",
        specs: [
            { icon: "cpu", key: "Microcontroller", val: "Arduino MEGA 2560 - coordinates motion control sensor matrices and timing relays." },
            { icon: "navigation", key: "Navigation", val: "Autonomous obstacle avoidance utilising triple Ultrasonic Ping Sensors combined with InfraRed tracking array." },
            { icon: "zap", key: "Disinfection Tech", val: "Dual 254nm Quartz Cold Cathode Ultraviolet (UV-C) tubes providing 99.9% bactericidal sterilization." },
            { icon: "droplet", key: "Atomization Spray", val: "12V micro-diaphragm pump with atomization misting nozzles for precise chemical antiseptic disperse." },
            { icon: "battery-charging", key: "Power Cell", val: "11.1V 2200mAh Lithium-Polymer (LiPo) cell offering 2.5 hours of autonomous operation." }
        ]
    },
    umbrella: {
        title: "Smart Umbrella",
        date: "December 2024 - February 2025",
        desc: "A smart personal safety shield designed to modernise traditional canopy protection by integrating automated mechanisms and high-visibility nighttime protection.",
        specs: [
            { icon: "toggle-left", key: "Drive Mechanism", val: "Bi-directional high-torque micro-servo motor operating a tension cables structure for smooth auto open/close actions." },
            { icon: "sun", key: "Shield Material", val: "Specialized double-layered 190T Pongee canopy fabric coated with titanium dioxide (TiO2) offering UPF 50+ UV filtration." },
            { icon: "sparkles", key: "Night Visibility", val: "Retroreflective Radium-impregnated outer border trims, generating visual high-contrast boundaries in motor vehicle headlamps up to 150 meters." },
            { icon: "battery", key: "Battery Unit", val: "Rechargeable internal 5V USB Lithium-Ion cell integrated within the handle structure." },
            { icon: "help-circle", key: "Safety Controls", val: "Dual pressure buttons inside the ergonomic grip, designed to prevent accidental opening triggers." },
            { icon: "award", key: "Patent Filed", val: "Design filed as Indian Patent Application No. 202541018433 A (\"Multi Purpose Umbrella\"), March 2025." }
        ]
    }
};

function initProjectModals() {
    const modal = document.getElementById("project-modal");
    window.openProjectModal = function(projectId) {
        const spec = projectSpecs[projectId];
        if (!spec) return;
        
        const detailsBox = document.getElementById("project-modal-details");
        
        let specsHtml = "";
        spec.specs.forEach(s => {
            specsHtml += `
                <div class="spec-list-item">
                    <i data-lucide="${s.icon}"></i>
                    <div>
                        <strong>${s.key}:</strong>
                        <span>${s.val}</span>
                    </div>
                </div>
            `;
        });
        
        detailsBox.innerHTML = `
            <div class="modal-spec-sheet">
                <div class="modal-spec-header">
                    <h3>${spec.title}</h3>
                    <span>${spec.date}</span>
                </div>
                <p class="modal-spec-desc">${spec.desc}</p>
                <div class="spec-list">
                    ${specsHtml}
                </div>
            </div>
        `;
        
        modal.style.display = "flex";
        document.body.style.overflow = "hidden"; // disable background scrolling
        
        if (window.lucide) {
            window.lucide.createIcons();
        }
    };
    
    window.closeProjectModal = function() {
        modal.style.display = "none";
        document.body.style.overflow = "auto"; // restore scrolling
    };
    
    // Close modal on outside click
    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            closeProjectModal();
        }
    });
}

/* ==========================================
   7. INTERACTIVE CONTACT FORM & LOCAL MEMORY INBOX
   ========================================== */
function initContactForm() {
    const form = document.getElementById("portfolio-contact-form");
    const successBlock = document.getElementById("form-success-block");
    const sendAnotherBtn = document.getElementById("btn-send-another");
    
    const inputName = document.getElementById("form-name");
    const inputEmail = document.getElementById("form-email");
    const inputSubject = document.getElementById("form-subject");
    const inputMessage = document.getElementById("form-message");
    
    const adminModal = document.getElementById("admin-inbox-modal");
    const toggleInboxBtn = document.getElementById("btn-toggle-inbox");
    const closeInboxBtn = document.getElementById("btn-close-inbox");
    const inboxMessagesList = document.getElementById("inbox-messages-list");
    
    if (!form) return;
    
    // Email Validation Helper
    function isValidEmail(email) {
        const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    }
    
    // Helper to clear error state on typing
    const inputs = [inputName, inputEmail, inputSubject, inputMessage];
    inputs.forEach(input => {
        input.addEventListener("input", () => {
            const group = input.parentElement;
            group.classList.remove("validated-invalid");
            group.classList.remove("shake-animation");
        });
    });
    
    // Form Submit Handler
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        
        let hasErrors = false;
        
        // Validate Name
        if (inputName.value.trim() === "") {
            const group = inputName.parentElement;
            group.classList.add("validated-invalid");
            group.classList.add("shake-animation");
            hasErrors = true;
        } else {
            inputName.parentElement.classList.add("validated-valid");
        }
        
        // Validate Email
        if (inputEmail.value.trim() === "" || !isValidEmail(inputEmail.value.trim())) {
            const group = inputEmail.parentElement;
            group.classList.add("validated-invalid");
            group.classList.add("shake-animation");
            hasErrors = true;
        } else {
            inputEmail.parentElement.classList.add("validated-valid");
        }
        
        // Validate Subject
        if (inputSubject.value.trim() === "") {
            const group = inputSubject.parentElement;
            group.classList.add("validated-invalid");
            group.classList.add("shake-animation");
            hasErrors = true;
        } else {
            inputSubject.parentElement.classList.add("validated-valid");
        }
        
        // Validate Message
        if (inputMessage.value.trim() === "") {
            const group = inputMessage.parentElement;
            group.classList.add("validated-invalid");
            group.classList.add("shake-animation");
            hasErrors = true;
        } else {
            inputMessage.parentElement.classList.add("validated-valid");
        }
        
        if (hasErrors) {
            // Remove shake animation class after completion to allow re-triggering
            setTimeout(() => {
                inputs.forEach(input => input.parentElement.classList.remove("shake-animation"));
            }, 500);
            return;
        }
        
        // Save to LocalStorage Inbox
        const newMessage = {
            name: inputName.value.trim(),
            email: inputEmail.value.trim(),
            subject: inputSubject.value.trim(),
            message: inputMessage.value.trim(),
            timestamp: new Date().toLocaleString()
        };
        
        let submissions = JSON.parse(localStorage.getItem("inbox_submissions")) || [];
        submissions.unshift(newMessage); // put new message at start
        localStorage.setItem("inbox_submissions", JSON.stringify(submissions));
        
        // Success Transition Animation
        form.style.opacity = "0";
        setTimeout(() => {
            form.style.display = "none";
            successBlock.style.display = "flex";
            
            // Trigger visual checkmark and paper plane flyby
            gsap.fromTo(".success-check", { scale: 0, rotation: -45 }, { scale: 1, rotation: 0, duration: 0.6, ease: "back.out(1.7)" });
            gsap.fromTo(".success-plane", 
                { x: -50, y: 50, opacity: 0 }, 
                { x: 250, y: -250, opacity: 1, duration: 1.2, ease: "power2.inOut" }
            );
        }, 300);
    });
    
    // Reset form to send another
    sendAnotherBtn.addEventListener("click", () => {
        successBlock.style.display = "none";
        form.style.display = "flex";
        form.reset();
        form.style.opacity = "1";
        
        // Remove valid highlights
        inputs.forEach(input => {
            input.parentElement.classList.remove("validated-valid");
            input.parentElement.classList.remove("validated-invalid");
        });
    });
    
    // Toggle Inbox Admin Modal View
    toggleInboxBtn.addEventListener("click", () => {
        loadInboxSubmissions();
        adminModal.style.display = "flex";
        document.body.style.overflow = "hidden";
    });
    
    closeInboxBtn.addEventListener("click", () => {
        adminModal.style.display = "none";
        document.body.style.overflow = "auto";
    });
    
    adminModal.addEventListener("click", (e) => {
        if (e.target === adminModal) {
            adminModal.style.display = "none";
            document.body.style.overflow = "auto";
        }
    });
    
    // Pull from local memory and inject into DOM
    function loadInboxSubmissions() {
        const submissions = JSON.parse(localStorage.getItem("inbox_submissions")) || [];
        inboxMessagesList.innerHTML = "";
        
        if (submissions.length === 0) {
            inboxMessagesList.innerHTML = `<div class="empty-inbox-msg">No submissions recorded yet. Try submitting the contact form!</div>`;
            return;
        }
        
        submissions.forEach(sub => {
            const card = document.createElement("div");
            card.className = "inbox-msg-card";
            card.innerHTML = `
                <div class="inbox-msg-meta">
                    <span>From: ${escapeHTML(sub.name)} (${escapeHTML(sub.email)})</span>
                    <span>${sub.timestamp}</span>
                </div>
                <div class="inbox-msg-subject">Subject: ${escapeHTML(sub.subject)}</div>
                <div class="inbox-msg-body">${escapeHTML(sub.message)}</div>
            `;
            inboxMessagesList.appendChild(card);
        });
    }
    
    function escapeHTML(str) {
        return str.replace(/[&<>'"]/g, 
            tag => ({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                "'": '&#39;',
                '"': '&quot;'
            }[tag] || tag)
        );
    }
}
