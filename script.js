(function () {
    "use strict";

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const html = document.documentElement;
    const themeToggle = document.getElementById("theme-toggle");
    const hamburger = document.getElementById("hamburger");
    const navLinks = document.getElementById("nav-links");
    const navWrap = document.querySelector(".nav-wrap");
    const toTop = document.getElementById("to-top");
    const yearEl = document.getElementById("year");
    const toastEl = document.getElementById("toast");

    themeToggle.addEventListener("click", function () {
        const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
        html.setAttribute("data-theme", next);
        localStorage.setItem("hn-theme", next);
    });

    function closeMenu() {
        navLinks.classList.remove("is-open");
        hamburger.classList.remove("is-open");
        hamburger.setAttribute("aria-expanded", "false");
    }

    hamburger.addEventListener("click", function (e) {
        e.stopPropagation();
        const open = navLinks.classList.toggle("is-open");
        hamburger.classList.toggle("is-open", open);
        hamburger.setAttribute("aria-expanded", String(open));
    });

    document.addEventListener("click", function (e) {
        if (navLinks.classList.contains("is-open") && !navLinks.contains(e.target) && !hamburger.contains(e.target)) {
            closeMenu();
        }
    });

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && navLinks.classList.contains("is-open")) {
            closeMenu();
            hamburger.focus();
        }
    });

    navLinks.querySelectorAll(".nav-link").forEach(function (link) {
        link.addEventListener("click", closeMenu);
    });

    const progressBar = document.getElementById("progress-bar");
    const scene = document.querySelector(".scene");
    let scrollTicking = false;

    function updateScrollFx() {
        const y = window.scrollY;
        navWrap.classList.toggle("is-scrolled", y > 24);
        toTop.classList.toggle("is-visible", y > 600);
        if (progressBar) {
            const max = document.documentElement.scrollHeight - window.innerHeight;
            progressBar.style.transform = "scaleX(" + (max > 0 ? Math.min(y / max, 1) : 0) + ")";
        }
        if (scene && !prefersReduced) {
            scene.style.transform = "translateY(" + y * 0.08 + "px)";
        }
        scrollTicking = false;
    }

    window.addEventListener("scroll", function () {
        if (!scrollTicking) {
            scrollTicking = true;
            requestAnimationFrame(updateScrollFx);
        }
    }, { passive: true });

    updateScrollFx();

    toTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
    });

    if (yearEl) yearEl.textContent = new Date().getFullYear();

    const spyLinks = Array.from(document.querySelectorAll(".nav-link"));
    const spiedSections = spyLinks
        .map(function (link) {
            return document.querySelector(link.getAttribute("href"));
        })
        .filter(Boolean);

    const spy = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                spyLinks.forEach(function (link) {
                    link.classList.toggle("is-active", link.getAttribute("href") === "#" + entry.target.id);
                });
            });
        },
        { rootMargin: "-40% 0px -55% 0px" }
    );

    spiedSections.forEach(function (section) {
        spy.observe(section);
    });

    const revealObserver = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    document.querySelectorAll(".reveal").forEach(function (el) {
        revealObserver.observe(el);
    });

    const roles = ["Flutter Developer", "Software Engineer", "Mobile Architect"];
    const roleEl = document.getElementById("role-type");

    function runTyper() {
        if (!prefersReduced) {
            let roleIndex = 0;
            let charIndex = 0;
            let deleting = false;

            function step() {
                const word = roles[roleIndex];
                charIndex += deleting ? -1 : 1;
                roleEl.textContent = word.slice(0, charIndex);

                let delay = deleting ? 38 : 74;
                if (!deleting && charIndex === word.length) {
                    delay = 2100;
                    deleting = true;
                } else if (deleting && charIndex === 0) {
                    deleting = false;
                    roleIndex = (roleIndex + 1) % roles.length;
                    delay = 420;
                }
                setTimeout(step, delay);
            }
            step();
        } else if (roleEl) {
            roleEl.textContent = roles[0];
        }
    }

    runTyper();

    document.querySelectorAll(".meter").forEach(function (meter) {
        meter.style.setProperty("--level", (meter.dataset.level || 50) + "%");
    });

    if (!prefersReduced && window.matchMedia("(pointer: fine)").matches) {
        document.querySelectorAll(".metric-card, .skill-card, .project-card, .cert-card").forEach(function (card) {
            card.classList.add("spotlight");
            card.addEventListener("pointermove", function (e) {
                const rect = card.getBoundingClientRect();
                card.style.setProperty("--mx", (e.clientX - rect.left) + "px");
                card.style.setProperty("--my", (e.clientY - rect.top) + "px");
            });
        });
    }

    const counters = document.querySelectorAll(".count");

    function renderCount(el, value, decimals) {
        el.textContent = value.toFixed(decimals);
    }

    function animateCount(el) {
        const target = parseFloat(el.dataset.count);
        const decimals = parseInt(el.dataset.decimals || "0", 10);

        if (prefersReduced) {
            renderCount(el, target, decimals);
            return;
        }

        const duration = 1500;
        const start = performance.now();

        function tick(now) {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            renderCount(el, target * eased, decimals);
            if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
    }

    const counterObserver = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    animateCount(entry.target);
                    counterObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.5 }
    );

    counters.forEach(function (el) {
        counterObserver.observe(el);
    });

    const tabs = document.querySelectorAll(".tab");
    const projectCards = document.querySelectorAll(".project-card");
    const emptyNote = document.getElementById("projects-empty");

    tabs.forEach(function (tab) {
        tab.addEventListener("click", function () {
            tabs.forEach(function (t) {
                t.classList.toggle("is-active", t === tab);
                t.setAttribute("aria-selected", String(t === tab));
            });

            const filter = tab.dataset.filter;
            let shown = 0;

            projectCards.forEach(function (card) {
                const match = filter === "all" || card.dataset.category === filter;
                card.classList.toggle("is-hidden", !match);
                card.classList.remove("is-entering");
                if (match) {
                    shown++;
                    void card.offsetWidth;
                    card.classList.add("is-entering");
                }
            });

            emptyNote.hidden = shown > 0;
        });
    });

    const modal = document.getElementById("cert-modal");
    const modalStage = document.getElementById("modal-stage");
    const modalTitle = document.getElementById("modal-title");
    const modalDownload = document.getElementById("modal-download");
    let lastFocused = null;

    function openModal(data) {
        modalTitle.innerHTML = data.title;
        modalDownload.href = data.src;
        modalStage.innerHTML = "";

        if (data.type === "pdf") {
            const frame = document.createElement("iframe");
            frame.src = data.src;
            frame.title = data.title;
            modalStage.appendChild(frame);
        } else {
            const img = document.createElement("img");
            img.src = data.src;
            img.alt = data.title;
            modalStage.appendChild(img);
        }

        lastFocused = document.activeElement;
        modal.hidden = false;
        modal.classList.remove("is-opening");
        void modal.offsetWidth;
        modal.classList.add("is-opening");
        document.body.style.overflow = "hidden";
        modal.querySelector(".icon-btn[data-close]").focus();
    }

    function closeModal() {
        modal.hidden = true;
        modal.classList.remove("is-opening");
        modalStage.innerHTML = "";
        document.body.style.overflow = "";
        if (lastFocused) lastFocused.focus();
    }

    document.querySelectorAll(".cert-view").forEach(function (btn) {
        btn.addEventListener("click", function () {
            openModal({
                title: btn.dataset.title,
                src: btn.dataset.src,
                type: btn.dataset.type
            });
        });
    });

    modal.addEventListener("click", function (e) {
        if (e.target.closest("[data-close]")) closeModal();
    });

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && !modal.hidden) closeModal();
    });

    let toastTimer = null;

    function showToast(message) {
        toastEl.textContent = message;
        toastEl.classList.add("is-visible");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () {
            toastEl.classList.remove("is-visible");
        }, 2400);
    }

    const copyBtn = document.getElementById("copy-email");

    copyBtn.addEventListener("click", function () {
        const email = copyBtn.dataset.email;

        function success() {
            copyBtn.classList.add("is-copied");
            showToast("// email copied to clipboard");
            setTimeout(function () {
                copyBtn.classList.remove("is-copied");
            }, 2000);
        }

        function legacyCopy() {
            const helper = document.createElement("textarea");
            helper.value = email;
            helper.setAttribute("readonly", "");
            helper.style.position = "fixed";
            helper.style.opacity = "0";
            document.body.appendChild(helper);
            helper.select();
            let copied = false;
            try {
                copied = document.execCommand("copy");
            } catch (err) {
                copied = false;
            }
            document.body.removeChild(helper);
            if (copied) {
                success();
            } else {
                showToast(email);
            }
        }

        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(email).then(success, legacyCopy);
        } else {
            legacyCopy();
        }
    });
})();
