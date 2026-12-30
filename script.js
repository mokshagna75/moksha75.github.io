
// Wait until HTML loads
document.addEventListener("DOMContentLoaded", function () {

    // Typing Animation
    const text = "Aspiring Software Developer";
    const typingElement = document.querySelector(".typing");

    let index = 0;

    function typeEffect() {

        if (index < text.length) {

            typingElement.textContent += text.charAt(index);

            index++;

            setTimeout(typeEffect, 100);
        }
    }

    typeEffect();


    // Mobile Navigation
    const menuButton = document.querySelector(".menu-btn");
    const nav = document.querySelector("nav");

    menuButton.addEventListener("click", function () {

        nav.classList.toggle("active");

        const isOpen = nav.classList.contains("active");

        menuButton.setAttribute("aria-expanded", isOpen);

        menuButton.textContent = isOpen ? "✕" : "☰";
    });


    // Close menu after clicking links
    document.querySelectorAll("nav a").forEach(function (link) {

        link.addEventListener("click", function () {

            nav.classList.remove("active");

            menuButton.textContent = "☰";

            menuButton.setAttribute("aria-expanded", "false");
        });

    });


    // Scroll Reveal Animation
    const sections = document.querySelectorAll(".section");

    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.15
    });

    sections.forEach(function (section) {

        section.classList.add("reveal");

        observer.observe(section);

    });


    // Automatic Footer Year
    document.getElementById("year").textContent =
        new Date().getFullYear();

});
