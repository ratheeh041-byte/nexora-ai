
// Update copyright year
document.getElementById("year").textContent =
    new Date().getFullYear();

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");

    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );
});

// Close mobile menu after clicking a link
mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// Reveal sections when scrolling
const revealElements = document.querySelectorAll(
    ".section-heading, .service-card, .product-section, .about-section, .contact-section"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(element => observer.observe(element));

console.log("Nexora AI website initialized!");



if (contactForm) {
    contactForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const formMessage = document.getElementById("formMessage");
        const formData = new FormData(contactForm);

        formMessage.textContent = "Sending your enquiry...";

        try {
            const response = await fetch("https://formspree.io/f/xljnonln", {
                method: "POST",
                body: formData,
                headers: {
                    "Accept": "application/json"
                }
            });

            if (response.ok) {
                formMessage.textContent = "Thank you! Your enquiry has been sent.";
                contactForm.reset();
            } else {
                formMessage.textContent = "Unable to send. Please try again.";
            }
        } catch (error) {
            formMessage.textContent = "Connection error. Please try again.";
        }
    });
}

