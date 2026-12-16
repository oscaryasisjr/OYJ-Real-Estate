
/* =====================================
   OYJ REAL ESTATE - SCROLL REVEAL
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    const revealElements = document.querySelectorAll(`
        .section-header,
        .property-card,
        .category-card,
        .about-content,
        .about-image,
        .why-us-card,
        .contact-content,
        .contact-info,
        .cta-content
    `);

    revealElements.forEach((element) => {
        element.classList.add("reveal");
    });

    const observer = new IntersectionObserver((entries, observer) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.12
    });

    revealElements.forEach((element) => {
        observer.observe(element);
    });

});
