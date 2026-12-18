

document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // MOBILE NAVIGATION
    // =====================================

    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            navLinks.classList.toggle("show");

            menuToggle.textContent =
                navLinks.classList.contains("show") ? "✕" : "☰";

        });

        document.querySelectorAll(".nav-links a").forEach(link => {

            link.addEventListener("click", function () {
                navLinks.classList.remove("show");
                menuToggle.textContent = "☰";
            });

        });

    }


    // =====================================
    // ACTIVE NAVIGATION PAGE
    // =====================================

    const currentPage = window.location.pathname.split("/").pop()
        || "index.html";

    document.querySelectorAll(".nav-links a").forEach(link => {

        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {
            link.classList.add("active");
        }

    });


    // =====================================
    // FALLING ROSE PETALS
    // =====================================

    const petalsContainer =
        document.getElementById("petals-container");

    const petals = ["🌹", "🌸", "🌺", "🌷", "💮", "🪻", "🌼", "💐", "🌻", "🥀", "🪷", "❤️", "Princess", "Phaizard", "P❤️P"];

    function createPetal() {

        if (!petalsContainer) return;

        const petal = document.createElement("span");

        petal.classList.add("petal");

        petal.textContent =
            petals[Math.floor(Math.random() * petals.length)];

        petal.style.left = Math.random() * 100 + "vw";

        petal.style.fontSize =
            (12 + Math.random() * 17) + "px";

        const duration = 6 + Math.random() * 8;

        petal.style.animationDuration = duration + "s";

        petalsContainer.appendChild(petal);

        setTimeout(() => {
            petal.remove();
        }, duration * 1000);

    }

    if (petalsContainer) {
        setInterval(createPetal, 700);
    }


    // =====================================
    // GOLDEN PARTICLES
    // =====================================

    const particlesContainer =
        document.getElementById("particles-container");

    function createParticle() {

        if (!particlesContainer) return;

        const particle = document.createElement("span");

        particle.classList.add("particle");

        particle.style.left = Math.random() * 100 + "vw";
        particle.style.top = Math.random() * 100 + "vh";

        particle.style.animationDelay =
            Math.random() * 3 + "s";

        particlesContainer.appendChild(particle);

        setTimeout(() => {
            particle.remove();
        }, 6000);

    }

    if (particlesContainer) {
        setInterval(createParticle, 350);
    }


    // =====================================
    // PAGE ENTRANCE ANIMATION
    // =====================================

    const animatedElements =
        document.querySelectorAll(".page-heading, .glass-card, .hero-content");

    animatedElements.forEach(element => {
        element.classList.add("fade-in");
    });


    // =====================================
    // ROMANTIC BACKGROUND MUSIC
    // =====================================

    const music = document.getElementById("backgroundMusic");
    const musicButton = document.getElementById("musicButton");

    if (music && musicButton) {

        musicButton.addEventListener("click", function () {

            if (music.paused) {

                music.play()
                    .then(() => {
                        musicButton.textContent = "♫ Music ON";
                    })
                    .catch(() => {
                        musicButton.textContent = "Music unavailable";
                    });

            } else {

                music.pause();
                musicButton.textContent = "♫ Play Music";

            }

        });

    }


    // =====================================
    // CURRENT YEAR
    // =====================================

    const yearElement = document.getElementById("currentYear");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    console.log("Princess 2027 website loaded successfully.");

    // ==================================
// PRINCESS'S NEW YEAR WISHES TO WHATSAPP
// ==================================

const wishForm = document.getElementById("wishForm");

if (wishForm) {

    wishForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const wish = document.getElementById("princessWish").value.trim();

        if (!wish) {
            alert("Please write your lovely wishes first ❤️");
            return;
        }

        // YOUR WHATSAPP NUMBER
        // Use country code 254 for Kenya.
        // Do not include the + sign.

        const whatsappNumber = "254791095106";

        const message =
            "Hello Phaizard! ❤️\n\n" +
            "These are my lovely wishes for you and us in 2027:\n\n" +
            wish +
            "\n\nHappy New Year! ❤️";

        const whatsappURL =
            "https://wa.me/" +
            whatsappNumber +
            "?text=" +
            encodeURIComponent(message);

        window.open(whatsappURL, "_blank");

    });

}

});
