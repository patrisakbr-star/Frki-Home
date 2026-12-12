
/* =====================================================
   FRKI — JAVASCRIPT WEBSITE
===================================================== */


/* =====================================================
   HERO BACKGROUND SLIDESHOW
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    const heroSlides = document.querySelectorAll(".hero-slide");

    if (heroSlides.length > 0) {

        let currentSlide = 0;

        heroSlides.forEach((slide, index) => {
            slide.classList.toggle("active", index === 0);
        });

        function nextHeroSlide() {

            heroSlides[currentSlide].classList.remove("active");

            currentSlide = (currentSlide + 1) % heroSlides.length;

            heroSlides[currentSlide].classList.add("active");

        }

        // Ganti slide setiap 4 detik
        setInterval(nextHeroSlide, 4000);

    }


    /* =====================================================
       LIGHTBOX GALERI
    ===================================================== */

    const galleryImages = document.querySelectorAll(".grid-gallery img");
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const closeBtn = document.querySelector(".close");

    // Buka gambar
    galleryImages.forEach(img => {

        img.addEventListener("click", () => {

            if (!lightbox || !lightboxImg) return;

            lightbox.style.display = "flex";
            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt;

            document.body.style.overflow = "hidden";

        });

    });

    // Tutup melalui tombol X
    if (closeBtn && lightbox) {

        closeBtn.addEventListener("click", () => {

            lightbox.style.display = "none";
            document.body.style.overflow = "";

        });

    }

    // Tutup dengan klik area luar gambar
    if (lightbox) {

        lightbox.addEventListener("click", (e) => {

            if (e.target === lightbox) {

                lightbox.style.display = "none";
                document.body.style.overflow = "";

            }

        });

    }


    /* =====================================================
       SCROLL ANIMATION
    ===================================================== */

    const scrollElements = document.querySelectorAll(".scroll-animate");

    function revealOnScroll() {

        scrollElements.forEach(element => {

            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;

            if (elementTop < windowHeight - 80) {
                element.classList.add("show");
            }

        });

    }

    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll();


    /* =====================================================
       ESC KEY — CLOSE LIGHTBOX
    ===================================================== */

    document.addEventListener("keydown", (e) => {

        if (e.key === "Escape" && lightbox &&
            lightbox.style.display === "flex") {

            lightbox.style.display = "none";
            document.body.style.overflow = "";

        }

    });


    /* =====================================================
       MOBILE NAVIGATION
    ===================================================== */

    const menuToggle = document.getElementById("menuToggle");
    const menu = document.getElementById("menu");

    if (menuToggle && menu) {

        menuToggle.addEventListener("click", () => {

            const isOpen = menu.classList.toggle("show");

            menuToggle.setAttribute("aria-expanded", String(isOpen));

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Tutup menu" : "Buka menu"
            );

        });

        menu.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                menu.classList.remove("show");

                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Buka menu");

            });

        });

    }

});
