
/* =====================================
   OYJ REAL ESTATE - HEADER
   SAME BEHAVIOR AS OYJ KUSINA
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    const navbarToggle = document.getElementById("navbar-toggle");
    const navMenu = document.getElementById("nav-menu");
    const header = document.getElementById("header");

    if (!navbarToggle || !navMenu || !header) return;


    /* =====================================
       OPEN / CLOSE MENU
    ===================================== */

    function toggleMenu(forceClose = false) {

        const isOpen = navMenu.classList.contains("active");

        const shouldOpen = forceClose ? false : !isOpen;

        navbarToggle.classList.toggle("active", shouldOpen);
        navMenu.classList.toggle("active", shouldOpen);

        navbarToggle.setAttribute(
            "aria-expanded",
            String(shouldOpen)
        );

    }


    /* =====================================
       HAMBURGER CLICK
    ===================================== */

    navbarToggle.addEventListener("click", (event) => {

        event.stopPropagation();

        toggleMenu();

    });


    /* =====================================
       CLOSE AFTER CLICKING NAV LINK
    ===================================== */

    navMenu.querySelectorAll(".nav-link").forEach(link => {

        link.addEventListener("click", () => {

            toggleMenu(true);

        });

    });


    /* =====================================
       CLICK OUTSIDE TO CLOSE
    ===================================== */

    document.addEventListener("click", (event) => {

        if (
            !header.contains(event.target) &&
            navMenu.classList.contains("active")
        ) {

            toggleMenu(true);

        }

    });


    /* =====================================
       ESCAPE KEY TO CLOSE
    ===================================== */

    document.addEventListener("keydown", (event) => {

        if (
            event.key === "Escape" &&
            navMenu.classList.contains("active")
        ) {

            toggleMenu(true);

            navbarToggle.focus();

        }

    });


    /* =====================================
       CLOSE WHEN RESIZING TO DESKTOP
    ===================================== */

    window.addEventListener("resize", () => {

        if (window.innerWidth > 900) {

            toggleMenu(true);

        }

    });

});
