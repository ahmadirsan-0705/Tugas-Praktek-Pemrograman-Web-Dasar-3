/* =========================
   1. TYPING EFFECT (AI NAME)
========================= */
const nameText = "Ahmad Irsan Rambe";
const nameElement = document.querySelector(".hero-text h1");

if (nameElement) {
    nameElement.innerHTML = "";
    let i = 0;

    function typing() {
        if (i < nameText.length) {
            nameElement.innerHTML += nameText.charAt(i);
            i++;
            setTimeout(typing, 80);
        }
    }

    typing();
}


/* =========================
   2. SCROLL ANIMATION
========================= */
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
});

document.querySelectorAll("section, .card").forEach(el => {
    el.classList.add("hidden");
    observer.observe(el);
});


/* =========================
   3. NAVBAR ACTIVE SCROLL
========================= */
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(a => {
        a.classList.remove("active");
        if (a.getAttribute("href") === "#" + current) {
            a.classList.add("active");
        }
    });
});


/* =========================
   4. SMOOTH SCROLL
========================= */
document.querySelectorAll(".navbar a").forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        target.scrollIntoView({
            behavior: "smooth"
        });
    });
});


/* =========================
   5. CURSOR GLOW EFFECT
========================= */
const cursor = document.createElement("div");
cursor.classList.add("cursor-glow");
document.body.appendChild(cursor);

document.addEventListener("mousemove", e => {
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
});


/* =========================
   6. CARD HOVER SOUND EFFECT (OPTIONAL FUN)
========================= */
document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("mouseenter", () => {
        card.style.transform = "scale(1.02)";
    });
    card.addEventListener("mouseleave", () => {
        card.style.transform = "scale(1)";
    });
});


/* =========================
   7. FAKE LOADING AI EFFECT
========================= */
window.addEventListener("load", () => {
    const loader = document.createElement("div");
    loader.innerHTML = "Initializing AI System...";
    loader.classList.add("loader");

    document.body.appendChild(loader);

    setTimeout(() => {
        loader.style.opacity = "0";
        setTimeout(() => loader.remove(), 500);
    }, 1500);
});