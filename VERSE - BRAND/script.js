/* ==============================
   VERSE - MAIN JAVASCRIPT
================================ */


/* 1. MOBILE MENU */

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

if (menuButton && nav) {

    menuButton.addEventListener('click', () => {

        const isOpen = nav.classList.toggle('open');

        menuButton.setAttribute(
            'aria-expanded',
            String(isOpen)
        );

    });

    // Close menu after clicking a link
    nav.querySelectorAll('a').forEach(link => {

        link.addEventListener('click', () => {

            nav.classList.remove('open');

            menuButton.setAttribute(
                'aria-expanded',
                'false'
            );

        });

    });

}


/* 2. SCROLL REVEAL ANIMATION */

const revealElements = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add('visible');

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

        element.classList.add('visible');

    });

}


/* 3. PRODUCT IMAGE FALLBACK */

const productImages = document.querySelectorAll('.product-image img');

productImages.forEach(image => {

    image.addEventListener('error', () => {

        image.style.display = 'none';

        console.warn(
            'Product image could not be loaded:',
            image.src
        );

    });

});


/* 4. FOOTER COPYRIGHT YEAR */

const copyrightText = document.querySelector('.footer-bottom p');

if (copyrightText) {

    copyrightText.textContent =
        `© ${new Date().getFullYear()} VERSE. ALL RIGHTS RESERVED.`;

}


/* 5. SMOOTH SCROLL FOR INTERNAL LINKS */

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener('click', function(event) {

        const targetId = this.getAttribute('href');

        if (!targetId || targetId === '#') return;

        const targetElement = document.querySelector(targetId);

        if (targetElement) {

            event.preventDefault();

            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });

        }

    });

});


/* 6. CONSOLE MESSAGE */

console.log(
    '%c VERSE ',
    'background: #080808; color: white; font-size: 24px; font-weight: bold; padding: 10px;'
);

console.log(
    'ANY ONE CAN BE A HERO.'
);


/* =========================================
   VERSE SALE POPUP - SHOW ON SHOP SCROLL
========================================= */

const salePopup = document.getElementById('salePopup');
const closeSale = document.getElementById('closeSale');
const shopSection = document.getElementById('shop');

const saleAlreadyShown = sessionStorage.getItem('verseSaleShown');

if (salePopup && closeSale && shopSection && !saleAlreadyShown) {

    const saleObserver = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                salePopup.classList.add('active');

                sessionStorage.setItem('verseSaleShown', 'true');

                saleObserver.disconnect();

            }

        });

    }, {
        threshold: 0.15
    });

    saleObserver.observe(shopSection);

    closeSale.addEventListener('click', () => {

        salePopup.classList.remove('active');

    });

    salePopup.addEventListener('click', (event) => {

        if (event.target === salePopup) {
            salePopup.classList.remove('active');
        }

    });

}


/* =========================================
   VERSE - SYNC BAG COUNT
========================================= */

function updateBagCount() {

    const cart = JSON.parse(localStorage.getItem("verseCart") || "[]");

    const count = cart.reduce((sum, item) => {
        return sum + Number(item.quantity || 0);
    }, 0);

    const bagCount = document.getElementById("bagCount");

    if (bagCount) {
        bagCount.textContent = `— ${count}`;
    }

}


// Update count when page loads
updateBagCount();


// Update count when cart changes in another page
window.addEventListener("storage", (event) => {

    if (event.key === "verseCart") {
        updateBagCount();
    }

});

/* =========================================
   VERSE — REALISTIC SNOWFALL ENGINE
   WINTER COLLECTION 2027
========================================= */

(() => {

    // Prevent duplicate initialization
    if (document.getElementById("verseSnowCanvas")) return;

    // Respect reduced motion preference
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    const canvas = document.createElement("canvas");

    canvas.id = "verseSnowCanvas";

    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d", {
        alpha: true
    });

    if (!ctx) {
        canvas.remove();
        return;
    }

    let width = 0;
    let height = 0;
    let snowflakes = [];

    let animationFrame;
    let lastTime = 0;

    const isMobile = window.innerWidth <= 768;

    const SNOW_COUNT = isMobile ? 45 : 95;

    const MAX_DELTA = 32;

    // Random helper
    const random = (min, max) => {
        return Math.random() * (max - min) + min;
    };

    // Create snowflake
    function createSnowflake(randomPosition = false) {

        const depth = random(0.3, 1);

        return {

            x: random(0, width),

            y: randomPosition
                ? random(0, height)
                : random(-80, -10),

            radius: random(1, 3.2) * depth,

            speed: random(0.45, 1.5) * depth,

            wind: random(-0.35, 0.35),

            opacity: random(0.3, 0.85),

            swing: random(0.5, 2),

            swingSpeed: random(0.001, 0.003),

            angle: random(0, Math.PI * 2),

            depth: depth

        };

    }

    // Resize canvas
    function resizeCanvas() {

        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

        width = window.innerWidth;

        height = window.innerHeight;

        canvas.width = width * dpr;

        canvas.height = height * dpr;

        canvas.style.width = width + "px";

        canvas.style.height = height + "px";

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const newCount = width <= 768 ? 45 : 95;

        snowflakes = Array.from(
            { length: newCount },
            () => createSnowflake(true)
        );

    }

    // Draw individual snowflake
    function drawSnowflake(flake) {

        ctx.save();

        ctx.globalAlpha = flake.opacity;

        ctx.fillStyle = "#ffffff";

        ctx.shadowBlur = flake.radius > 2 ? 7 : 3;

        ctx.shadowColor = "rgba(255,255,255,0.65)";

        ctx.beginPath();

        ctx.arc(
            flake.x,
            flake.y,
            flake.radius,
            0,
            Math.PI * 2
        );

        ctx.fill();

        ctx.restore();

    }

    // Animation loop
    function animate(timestamp) {

        if (!lastTime) lastTime = timestamp;

        const delta = Math.min(
            timestamp - lastTime,
            MAX_DELTA
        );

        lastTime = timestamp;

        ctx.clearRect(0, 0, width, height);

        snowflakes.forEach(flake => {

            // Natural falling motion
            flake.angle += flake.swingSpeed * delta;

            flake.x += (
                flake.wind +
                Math.sin(flake.angle) * flake.swing
            ) * delta * 0.035;

            flake.y += flake.speed * delta * 0.055;

            // Horizontal boundaries
            if (flake.x > width + 10) {
                flake.x = -10;
            }

            if (flake.x < -10) {
                flake.x = width + 10;
            }

            // Reset when snowflake reaches bottom
            if (flake.y > height + 10) {

                Object.assign(
                    flake,
                    createSnowflake(false)
                );

            }

            drawSnowflake(flake);

        });

        animationFrame = requestAnimationFrame(animate);

    }

    // Initialize
    resizeCanvas();

    window.addEventListener("resize", resizeCanvas, {
        passive: true
    });

    // Pause animation when tab is inactive
    document.addEventListener("visibilitychange", () => {

        if (document.hidden) {

            cancelAnimationFrame(animationFrame);

            lastTime = 0;

        } else {

            lastTime = 0;

            animationFrame = requestAnimationFrame(animate);

        }

    });

    animationFrame = requestAnimationFrame(animate);

})();