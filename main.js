document.addEventListener('DOMContentLoaded', () => {
    // Nav works staticsally via CSS now


    // 2. Vanilla-Tilt for 3D Device Cards
    // This gives the cards a physical, floaty feel typical of high-end Apple/Stripe pages
    if (typeof VanillaTilt !== 'undefined') {
        VanillaTilt.init(document.querySelectorAll(".feature-card-img"), {
            max: 8,              // Max tilt rotation (degrees)
            speed: 500,          // Transition speed
            glare: true,         // Adds a light glare effect
            "max-glare": 0.15,   // Very subtle glossy glare
            scale: 1.02          // Slight scale-up for physical presence
        });

        VanillaTilt.init(document.querySelectorAll(".lifestyle-img"), {
            max: 4,
            speed: 700,
            glare: true,
            "max-glare": 0.08,
            scale: 1.01
        });
    }

    // 3. GSAP & ScrollTrigger Animations for Scrollytelling
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        // Initial Page Load Animation for Hero
        const heroTl = gsap.timeline();
        heroTl.fromTo(".badge",
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 1.2, ease: "power4.out" })
            .fromTo(".main-title",
                { opacity: 0, y: 40 },
                { opacity: 1, y: 0, duration: 1.2, ease: "power4.out" },
                "-=1.0");

        // a. Badge Dispersal (Sinks backward when scrolling away)
        gsap.to(".badge", {
            scrollTrigger: {
                trigger: ".hero",
                start: "top top",
                end: "center top",
                scrub: 0.5
            },
            y: -30,
            opacity: 0
        });

        // b. Replace native CSS staggered fades with robust GSAP triggers
        // We override the CSS opacity trick dynamically
        const fadeElements = document.querySelectorAll('.animate-fade-up');
        fadeElements.forEach((el) => {
            // Re-use the delay defined in CSS HTML inline styles
            let delayVal = 0;
            if (el.style.animationDelay) {
                delayVal = parseFloat(el.style.animationDelay);
                el.style.animationDelay = ''; // Clear it so GSAP can take over cleanly
            }

            // Immediately set to 0 for initial state
            gsap.set(el, { opacity: 0, y: 40 });

            gsap.to(el, {
                scrollTrigger: {
                    trigger: el,
                    start: "top 85%", // Start when element hits 85% depth of the viewport
                    toggleActions: "play none none reverse" // re-animates if they scroll back up
                },
                y: 0,
                opacity: 1,
                duration: 1.2,
                ease: "power4.out",
                delay: delayVal
            });
        });

        // c. The Highlight "Draw" tied exactly to the scroll position
        const highlights = document.querySelectorAll('.highlight');
        highlights.forEach(highlight => {
            ScrollTrigger.create({
                trigger: highlight,
                start: "top 75%",
                onEnter: () => highlight.classList.add("is-drawn"),
                onLeaveBack: () => highlight.classList.remove("is-drawn") // Erases it when scrolling back!
            });
        });
    }
});
