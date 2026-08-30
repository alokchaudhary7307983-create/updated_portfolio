/* =========================================================
   ALOK CHAUDHARY PORTFOLIO
   PREMIUM JAVASCRIPT
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       PRELOADER
    ====================================================== */

    const preloader =
        document.getElementById("preloader");

    window.addEventListener("load", () => {

        setTimeout(() => {

            if (preloader) {
                preloader.classList.add("hide");
            }

        }, 700);

    });


    /* =====================================================
       PARTICLES
    ====================================================== */

    const particles =
        document.getElementById("particles");

    if (particles) {

        const particleCount =
            window.innerWidth <= 600 ? 25 : 55;

        for (let i = 0; i < particleCount; i++) {

            const particle =
                document.createElement("span");

            particle.className =
                "particle";

            particle.style.left =
                `${Math.random() * 100}%`;

            particle.style.animationDuration =
                `${7 + Math.random() * 12}s`;

            particle.style.animationDelay =
                `${Math.random() * 8}s`;

            particle.style.opacity =
                `${0.2 + Math.random() * 0.7}`;

            particles.appendChild(particle);

        }

    }


    /* =====================================================
       TYPING EFFECT
    ====================================================== */

    const typingText =
        document.getElementById("typingText");

    if (typingText) {

        const roles = [
            "Python Developer",
            "Django Developer",
            "AI / ML Enthusiast",
            "Backend Developer"
        ];

        let roleIndex = 0;
        let charIndex = 0;
        let deleting = false;

        function typeWriter() {

            const currentRole =
                roles[roleIndex];

            if (deleting) {
                charIndex--;
            } else {
                charIndex++;
            }

            typingText.textContent =
                currentRole.substring(
                    0,
                    charIndex
                );

            let speed =
                deleting ? 55 : 90;

            if (
                !deleting &&
                charIndex === currentRole.length
            ) {

                speed = 1600;
                deleting = true;

            } else if (
                deleting &&
                charIndex === 0
            ) {

                deleting = false;

                roleIndex =
                    (roleIndex + 1) %
                    roles.length;

                speed = 500;

            }

            setTimeout(
                typeWriter,
                speed
            );

        }

        typeWriter();

    }


    /* =====================================================
       THEME TOGGLE
    ====================================================== */

    const themeToggle =
        document.getElementById(
            "themeToggle"
        );

    const savedTheme =
        localStorage.getItem(
            "portfolio-theme"
        );

    if (savedTheme === "light") {

        document.body.classList.add(
            "light-theme"
        );

    }

    function updateThemeIcon() {

        if (!themeToggle) return;

        const icon =
            themeToggle.querySelector("i");

        if (!icon) return;

        const isLight =
            document.body.classList.contains(
                "light-theme"
            );

        icon.classList.toggle(
            "fa-sun",
            isLight
        );

        icon.classList.toggle(
            "fa-moon",
            !isLight
        );

    }

    updateThemeIcon();


    if (themeToggle) {

        themeToggle.addEventListener(
            "click",
            () => {

                document.body.classList.toggle(
                    "light-theme"
                );

                const isLight =
                    document.body.classList.contains(
                        "light-theme"
                    );

                localStorage.setItem(
                    "portfolio-theme",
                    isLight
                        ? "light"
                        : "dark"
                );

                updateThemeIcon();

            }
        );

    }


    /* =====================================================
       MOBILE MENU
    ====================================================== */

    const menuToggle =
        document.getElementById(
            "menuToggle"
        );

    const navMenu =
        document.getElementById(
            "navMenu"
        );

    if (menuToggle && navMenu) {

        menuToggle.addEventListener(
            "click",
            () => {

                menuToggle.classList.toggle(
                    "active"
                );

                navMenu.classList.toggle(
                    "active"
                );

                document.body.classList.toggle(
                    "menu-open"
                );

            }
        );


        navMenu
            .querySelectorAll(".nav-link")
            .forEach(link => {

                link.addEventListener(
                    "click",
                    () => {

                        menuToggle.classList.remove(
                            "active"
                        );

                        navMenu.classList.remove(
                            "active"
                        );

                        document.body.classList.remove(
                            "menu-open"
                        );

                    }
                );

            });

    }


    /* =====================================================
       SMOOTH SCROLL
    ====================================================== */

    document
        .querySelectorAll(
            'a[href^="#"]'
        )
        .forEach(link => {

            link.addEventListener(
                "click",
                event => {

                    const targetId =
                        link.getAttribute(
                            "href"
                        );

                    if (
                        !targetId ||
                        targetId === "#"
                    ) {

                        event.preventDefault();

                        return;

                    }

                    const target =
                        document.querySelector(
                            targetId
                        );

                    if (!target) return;

                    event.preventDefault();

                    const navbar =
                        document.querySelector(
                            ".navbar"
                        );

                    const offset =
                        navbar
                            ? navbar.offsetHeight
                            : 0;

                    const position =
                        target.getBoundingClientRect()
                            .top +
                        window.scrollY -
                        offset;

                    window.scrollTo({

                        top: position,

                        behavior: "smooth"

                    });

                }
            );

        });


    /* =====================================================
       SCROLL REVEAL
    ====================================================== */

    const revealElements =
        document.querySelectorAll(
            ".reveal"
        );

    if (
        "IntersectionObserver"
        in window
    ) {

        const revealObserver =
            new IntersectionObserver(
                (entries, observer) => {

                    entries.forEach(
                        entry => {

                            if (
                                entry.isIntersecting
                            ) {

                                entry.target
                                    .classList
                                    .add(
                                        "visible"
                                    );

                                observer.unobserve(
                                    entry.target
                                );

                            }

                        }
                    );

                },
                {
                    threshold: 0.12,
                    rootMargin:
                        "0px 0px -50px 0px"
                }
            );

        revealElements.forEach(
            element => {

                revealObserver.observe(
                    element
                );

            }
        );

    } else {

        revealElements.forEach(
            element => {

                element.classList.add(
                    "visible"
                );

            }
        );

    }


    /* =====================================================
       COUNTERS
    ====================================================== */

    const counters =
        document.querySelectorAll(
            ".counter"
        );

    let countersStarted = false;

    function animateCounters() {

        if (countersStarted) return;

        countersStarted = true;

        counters.forEach(counter => {

            const target =
                Number(
                    counter.dataset.target
                );

            const suffix =
                counter.dataset.suffix || "";

            const duration = 1700;

            const start =
                performance.now();

            function update(time) {

                const progress =
                    Math.min(
                        (time - start) /
                        duration,
                        1
                    );

                const eased =
                    1 -
                    Math.pow(
                        1 - progress,
                        3
                    );

                const value =
                    Math.floor(
                        target * eased
                    );

                counter.textContent =
                    value + suffix;

                if (progress < 1) {

                    requestAnimationFrame(
                        update
                    );

                } else {

                    counter.textContent =
                        target + suffix;

                }

            }

            requestAnimationFrame(
                update
            );

        });

    }


    const stats =
        document.querySelector(
            ".stats"
        );

    if (
        stats &&
        "IntersectionObserver"
        in window
    ) {

        const statsObserver =
            new IntersectionObserver(
                entries => {

                    entries.forEach(
                        entry => {

                            if (
                                entry.isIntersecting
                            ) {

                                animateCounters();

                                statsObserver.unobserve(
                                    entry.target
                                );

                            }

                        }
                    );

                },
                {
                    threshold: .4
                }
            );

        statsObserver.observe(
            stats
        );

    }


    /* =====================================================
       SKILL BAR ANIMATION
    ====================================================== */

    const skillBars =
        document.querySelectorAll(
            ".skill-progress span"
        );

    if (
        "IntersectionObserver"
        in window
    ) {

        const skillObserver =
            new IntersectionObserver(
                entries => {

                    entries.forEach(
                        entry => {

                            if (
                                entry.isIntersecting
                            ) {

                                const width =
                                    entry.target
                                        .dataset
                                        .width;

                                entry.target.style.width =
                                    width;

                                skillObserver.unobserve(
                                    entry.target
                                );

                            }

                        }
                    );

                },
                {
                    threshold: .4
                }
            );

        skillBars.forEach(
            bar => {

                skillObserver.observe(
                    bar
                );

            }
        );

    }


    /* =====================================================
       NAVBAR SCROLL
    ====================================================== */

    const navbar =
        document.getElementById(
            "navbar"
        );

    function handleNavbar() {

        if (!navbar) return;

        navbar.classList.toggle(
            "scrolled",
            window.scrollY > 40
        );

    }

    window.addEventListener(
        "scroll",
        handleNavbar,
        {
            passive: true
        }
    );

    handleNavbar();


    /* =====================================================
       ACTIVE NAVIGATION
    ====================================================== */

    const sections =
        document.querySelectorAll(
            "main section[id]"
        );

    const navLinks =
        document.querySelectorAll(
            ".nav-link"
        );

    function updateActiveSection() {

        let current =
            "home";

        const position =
            window.scrollY +
            window.innerHeight * .35;

        sections.forEach(
            section => {

                const top =
                    section.offsetTop;

                const bottom =
                    top +
                    section.offsetHeight;

                if (
                    position >= top &&
                    position < bottom
                ) {

                    current =
                        section.id;

                }

            }
        );

        navLinks.forEach(
            link => {

                link.classList.toggle(
                    "active",
                    link.getAttribute(
                        "href"
                    ) === `#${current}`
                );

            }
        );

    }

    window.addEventListener(
        "scroll",
        updateActiveSection,
        {
            passive: true
        }
    );

    updateActiveSection();


    /* =====================================================
       BACK TO TOP
    ====================================================== */

    const backTop =
        document.getElementById(
            "backTop"
        );

    if (backTop) {

        window.addEventListener(
            "scroll",
            () => {

                backTop.classList.toggle(
                    "show",
                    window.scrollY > 600
                );

            },
            {
                passive: true
            }
        );


        backTop.addEventListener(
            "click",
            () => {

                window.scrollTo({

                    top: 0,

                    behavior: "smooth"

                });

            }
        );

    }


    /* =====================================================
       COPY PHONE / EMAIL
    ====================================================== */

    const copyContacts =
        document.querySelectorAll(
            ".copy-contact"
        );

    copyContacts.forEach(
        card => {

            card.addEventListener(
                "click",
                async () => {

                    const text =
                        card.dataset.copy;

                    if (!text) return;

                    try {

                        await navigator
                            .clipboard
                            .writeText(
                                text
                            );

                        showCopied(
                            card
                        );

                    } catch (error) {

                        fallbackCopy(
                            text,
                            card
                        );

                    }

                }
            );

        }
    );


    function fallbackCopy(
        text,
        card
    ) {

        const textarea =
            document.createElement(
                "textarea"
            );

        textarea.value =
            text;

        textarea.style.position =
            "fixed";

        textarea.style.opacity =
            "0";

        document.body.appendChild(
            textarea
        );

        textarea.select();

        try {

            document.execCommand(
                "copy"
            );

            showCopied(
                card
            );

        } catch {

            alert(
                "Copy failed. Please copy manually."
            );

        }

        textarea.remove();

    }


    function showCopied(card) {

        const info =
            card.querySelector(
                ".contact-info"
            );

        if (!info) return;

        const strong =
            info.querySelector(
                "strong"
            );

        if (!strong) return;

        const original =
            strong.textContent;

        strong.textContent =
            "Copied successfully!";

        strong.style.color =
            "#64ffda";

        card.style.borderColor =
            "rgba(100,255,218,.5)";

        setTimeout(
            () => {

                strong.textContent =
                    original;

                strong.style.color =
                    "";

                card.style.borderColor =
                    "";

            },
            1600
        );

    }


    /* =====================================================
       PROJECT 3D TILT
    ====================================================== */

    const projectCards =
        document.querySelectorAll(
            ".project-card"
        );

    projectCards.forEach(
        card => {

            card.addEventListener(
                "mousemove",
                event => {

                    if (
                        window.innerWidth <=
                        850
                    ) return;

                    const rect =
                        card.getBoundingClientRect();

                    const x =
                        event.clientX -
                        rect.left;

                    const y =
                        event.clientY -
                        rect.top;

                    const centerX =
                        rect.width / 2;

                    const centerY =
                        rect.height / 2;

                    const rotateX =
                        ((y - centerY) /
                            centerY) *
                        -4;

                    const rotateY =
                        ((x - centerX) /
                            centerX) *
                        4;

                    card.style.transform =
                        `
                        perspective(1000px)
                        rotateX(${rotateX}deg)
                        rotateY(${rotateY}deg)
                        translateY(-8px)
                        `;

                }
            );


            card.addEventListener(
                "mouseleave",
                () => {

                    card.style.transform =
                        "";

                }
            );

        }
    );


    /* =====================================================
       CUSTOM CURSOR
    ====================================================== */

    const cursorDot =
        document.querySelector(
            ".cursor-dot"
        );

    const cursorOutline =
        document.querySelector(
            ".cursor-outline"
        );

    if (
        cursorDot &&
        cursorOutline &&
        window.matchMedia(
            "(pointer:fine)"
        ).matches
    ) {

        let mouseX = 0;
        let mouseY = 0;

        let outlineX = 0;
        let outlineY = 0;

        document.addEventListener(
            "mousemove",
            event => {

                mouseX =
                    event.clientX;

                mouseY =
                    event.clientY;

                cursorDot.style.left =
                    `${mouseX}px`;

                cursorDot.style.top =
                    `${mouseY}px`;

            }
        );


        function animateCursor() {

            outlineX +=
                (mouseX - outlineX) *
                .15;

            outlineY +=
                (mouseY - outlineY) *
                .15;

            cursorOutline.style.left =
                `${outlineX}px`;

            cursorOutline.style.top =
                `${outlineY}px`;

            requestAnimationFrame(
                animateCursor
            );

        }

        animateCursor();


        const interactiveElements =
            document.querySelectorAll(
                "a, button, .skill-card, .project-card"
            );

        interactiveElements.forEach(
            element => {

                element.addEventListener(
                    "mouseenter",
                    () => {

                        cursorOutline
                            .classList
                            .add(
                                "hover"
                            );

                    }
                );

                element.addEventListener(
                    "mouseleave",
                    () => {

                        cursorOutline
                            .classList
                            .remove(
                                "hover"
                            );

                    }
                );

            }
        );

    }


    /* =====================================================
       MAGNETIC BUTTONS
    ====================================================== */

    const magneticElements =
        document.querySelectorAll(
            ".magnetic"
        );

    magneticElements.forEach(
        element => {

            element.addEventListener(
                "mousemove",
                event => {

                    if (
                        window.innerWidth <=
                        850
                    ) return;

                    const rect =
                        element.getBoundingClientRect();

                    const x =
                        event.clientX -
                        rect.left -
                        rect.width / 2;

                    const y =
                        event.clientY -
                        rect.top -
                        rect.height / 2;

                    element.style.transform =
                        `
                        translate(
                            ${x * .12}px,
                            ${y * .12}px
                        )
                        `;

                }
            );


            element.addEventListener(
                "mouseleave",
                () => {

                    element.style.transform =
                        "";

                }
            );

        }
    );


    /* =====================================================
       GITHUB PLACEHOLDER
    ====================================================== */

    document
        .querySelectorAll(
            ".github-placeholder"
        )
        .forEach(
            link => {

                link.addEventListener(
                    "click",
                    event => {

                        event.preventDefault();

                        alert(
                            "GitHub repository link will be added soon."
                        );

                    }
                );

            }
        );


    /* =====================================================
       CONSOLE
    ====================================================== */

    console.log(
        "%c ALOK CHAUDHARY ",
        "color:#64ffda;font-size:20px;font-weight:900;"
    );

    console.log(
        "%c Python • Django • AI/ML ",
        "color:#8b96a8;font-size:13px;"
    );

});