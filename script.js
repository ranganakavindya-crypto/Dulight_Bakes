// Loader
window.addEventListener("load", () => {
    const loader = document.querySelector(".loader");
    setTimeout(() => loader.classList.add("hide"), 600);
});

// Mobile nav
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    navToggle.classList.toggle("open");
});

// Close nav when clicking link (mobile)
document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.classList.remove("open");
    });
});

// Active link on scroll
const sections = document.querySelectorAll("section[id]");
const navAnchors = document.querySelectorAll(".nav-link");

function setActiveLink() {
    const scrollY = window.pageYOffset;
    sections.forEach(sec => {
        const top = sec.offsetTop - 120;
        const height = sec.offsetHeight;
        const id = sec.getAttribute("id");
        const link = document.querySelector(`.nav-link[href="#${id}"]`);
        if (scrollY >= top && scrollY < top + height) {
            navAnchors.forEach(a => a.classList.remove("active"));
            if (link) link.classList.add("active");
        }
    });
}
window.addEventListener("scroll", setActiveLink);

// Reveal on scroll
const revealEls = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 }
);
revealEls.forEach(el => observer.observe(el));

// Menu tabs
const tabs = document.querySelectorAll(".menu-tab");
const menuGrids = {
    cakes: document.getElementById("menu-cakes"),
    cupcakes: document.getElementById("menu-cupcakes"),
    savory: document.getElementById("menu-savory")
};

tabs.forEach(tab => {
    tab.addEventListener("click", () => {
        tabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        const activeTab = tab.dataset.tab;
        Object.entries(menuGrids).forEach(([key, grid]) => {
            grid.classList.toggle("hidden", key !== activeTab);
        });
    });
});

// Gallery modal
const galleryItems = document.querySelectorAll(".gallery-item");
const modal = document.getElementById("galleryModal");
const modalImage = modal.querySelector(".modal-image");
const modalCaption = modal.querySelector(".modal-caption");
const modalClose = modal.querySelector(".modal-close");

galleryItems.forEach(item => {
    item.addEventListener("click", () => {
        const caption = item.dataset.caption;
        modalCaption.textContent = caption;
        modal.classList.add("open");
    });
});

modalClose.addEventListener("click", () => modal.classList.remove("open"));
modal.addEventListener("click", e => {
    if (e.target === modal) modal.classList.remove("open");
});

// WhatsApp Contact Form - Updated for real functionality
const form = document.getElementById("orderForm");
const statusText = document.createElement("p"); // Create status element dynamically
statusText.id = "formStatus";
statusText.style.cssText = "margin-top: 1rem; padding: 0.8rem; border-radius: 0.5rem; font-weight: 500; text-align: center;";
form.parentNode.insertBefore(statusText, form.nextSibling);

form.addEventListener("submit", e => {
    e.preventDefault();

    // Collect all form data
    const name = document.getElementById("name").value || 'Customer';
    const phone = document.getElementById("phone").value || 'No phone';
    const date = document.getElementById("date").value || 'ASAP';
    const servings = document.getElementById("servings").value || 'Not specified';
    const flavor = document.getElementById("flavor").value || 'Surprise me!';
    const message = document.getElementById("message").value || 'Custom cake order';

    // WhatsApp number (Sri Lanka format - no +)
    const whatsappNumber = "94714623107";

    // Create formatted WhatsApp message
    const whatsappMsg = `🎂 *New Cake Order from Dulight Bakes Website!* 🎂%0A%0A👤 *Name:* ${encodeURIComponent(name)}%0A📞 *Phone:* ${encodeURIComponent(phone)}%0A📅 *Date:* ${encodeURIComponent(date)}%0A🍰 *Servings:* ${servings}%0A✨ *Flavor:* ${encodeURIComponent(flavor)}%0A💡 *Design/Message:* ${encodeURIComponent(message)}%0A%0A*Ready to confirm order details!* 😊`;

    // WhatsApp URL
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${whatsappMsg}`;

    // Show status and open WhatsApp
    statusText.textContent = "🎉 Opening WhatsApp... Your order is ready to send!";
    statusText.style.color = "#3d8b4b";
    statusText.style.background = "#e8f5e8";

    // Open WhatsApp in new tab/window
    window.open(whatsappURL, '_blank');

    // Reset form after short delay
    setTimeout(() => {
        form.reset();
        statusText.textContent = "✅ Order request sent to WhatsApp! We'll contact you soon.";
        setTimeout(() => {
            statusText.style.display = "none";
        }, 4000);
    }, 1000);
});

// Dynamic year
document.getElementById("year").textContent = new Date().getFullYear();