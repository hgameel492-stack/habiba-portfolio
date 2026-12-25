/* =========================================
   HABIBA GAMAL | AI & DATA SCIENCE PORTFOLIO
   Main JavaScript
========================================= */

"use strict";

document.addEventListener("DOMContentLoaded", () => {

    /* =========================================
       1. SELECT ELEMENTS
    ========================================= */

    const header = document.querySelector("header");
    const menuIcon = document.querySelector("#menu-icon");
    const navbar = document.querySelector(".navbar");
    const navLinks = document.querySelectorAll(".navbar a");


    /* =========================================
       2. MOBILE NAVIGATION
    ========================================= */

    if (menuIcon && navbar) {

        menuIcon.setAttribute("role", "button");
        menuIcon.setAttribute("tabindex", "0");
        menuIcon.setAttribute("aria-label", "Toggle navigation");
        menuIcon.setAttribute("aria-expanded", "false");

        function toggleMenu() {
            const isActive = navbar.classList.toggle("active");

            menuIcon.classList.toggle("bx-x", isActive);
            menuIcon.classList.toggle("bx-menu", !isActive);

            menuIcon.setAttribute(
                "aria-expanded",
                String(isActive)
            );
        }

        function closeMenu() {
            navbar.classList.remove("active");

            menuIcon.classList.remove("bx-x");
            menuIcon.classList.add("bx-menu");

            menuIcon.setAttribute("aria-expanded", "false");
        }

        menuIcon.addEventListener("click", toggleMenu);

        menuIcon.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                toggleMenu();
            }
        });

        navLinks.forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                closeMenu();
            }
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 768) {
                closeMenu();
            }
        });
    }


    /* =========================================
       3. STICKY HEADER
    ========================================= */

    function handleHeaderScroll() {
        if (header) {
            header.classList.toggle(
                "sticky",
                window.scrollY > 50
            );
        }
    }

    window.addEventListener("scroll", handleHeaderScroll);
    handleHeaderScroll();


    /* =========================================
       4. ACTIVE NAVIGATION LINK
    ========================================= */

    const currentPage = window.location.pathname
        .split("/")
        .pop()
        .toLowerCase() || "index.html";

    navLinks.forEach(link => {
        const linkPage = link.getAttribute("href");

        if (!linkPage) return;

        const normalizedLink = linkPage
            .split("/")
            .pop()
            .toLowerCase();

        if (normalizedLink === currentPage) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        } else {
            link.classList.remove("active");
            link.removeAttribute("aria-current");
        }
    });


    /* =========================================
       5. TYPED TEXT ANIMATION
    ========================================= */

    const typedElement = document.querySelector(".multiple-text");

    if (typedElement && typeof Typed !== "undefined") {

        new Typed(".multiple-text", {
            strings: [
                "Artificial Intelligence",
                "Machine Learning",
                "Data Science",
                "Generative AI",
                "Data Analytics",
                "Natural Language Processing"
            ],

            typeSpeed: 65,
            backSpeed: 35,
            backDelay: 1400,
            startDelay: 300,

            loop: true,
            showCursor: true,
            cursorChar: "|"
        });
    }


    /* =========================================
       6. SCROLL REVEAL ANIMATION
    ========================================= */

    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window && revealElements.length) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {
                        entry.target.classList.add("show");

                        observer.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    } else {
        revealElements.forEach(element => {
            element.classList.add("show");
        });
    }


    /* =========================================
       7. PORTFOLIO FILTER
    ========================================= */

    const filterButtons = document.querySelectorAll(".filter-btn");
    const portfolioCards = document.querySelectorAll(".portfolio-card");

    if (filterButtons.length && portfolioCards.length) {

        filterButtons.forEach(button => {

            button.addEventListener("click", () => {

                const selectedFilter = button.dataset.filter;

                filterButtons.forEach(btn => {
                    btn.classList.remove("active");
                });

                button.classList.add("active");

                portfolioCards.forEach(card => {

                    const category = card.dataset.category;

                    const shouldShow =
                        selectedFilter === "all" ||
                        category === selectedFilter;

                    card.hidden = !shouldShow;

                });

            });

        });

    }


    /* =========================================
       8. CURRENT YEAR
    ========================================= */

    const yearElement = document.querySelector("#current-year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    /* =========================================
       9. CONTACT FORM
    ========================================= */

    const contactForm = document.querySelector("#contact-form");

    if (contactForm) {

        contactForm.addEventListener("submit", (event) => {

            event.preventDefault();

            const name = contactForm.querySelector('[name="name"]');
            const email = contactForm.querySelector('[name="email"]');
            const subject = contactForm.querySelector('[name="subject"]');
            const message = contactForm.querySelector('[name="message"]');

            if (!name || !email || !subject || !message) {
                return;
            }

            const nameValue = name.value.trim();
            const emailValue = email.value.trim();
            const subjectValue = subject.value.trim();
            const messageValue = message.value.trim();

            if (!nameValue || !emailValue || !subjectValue || !messageValue) {
                alert("Please complete all fields.");
                return;
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(emailValue)) {
                alert("Please enter a valid email address.");
                email.focus();
                return;
            }

            const recipient = "hgameel492@gmail.com";

            const mailSubject = encodeURIComponent(subjectValue);

            const mailBody = encodeURIComponent(
                `Name: ${nameValue}\n` +
                `Email: ${emailValue}\n\n` +
                `Message:\n${messageValue}`
            );

            const mailtoLink =
                `mailto:${recipient}?subject=${mailSubject}&body=${mailBody}`;

            window.location.href = mailtoLink;

        });

    }


    /* =========================================
       10. SMOOTH SCROLL FOR INTERNAL LINKS
    ========================================= */

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }

        });

    });


    /* =========================================
       11. IMAGE FALLBACK
    ========================================= */

    document.querySelectorAll("img").forEach(img => {

        img.addEventListener("error", () => {
            console.warn("Image could not be loaded:", img.src);
        });

    });


    console.log(
        "Habiba Gamal Portfolio | JavaScript initialized successfully."
    );

});