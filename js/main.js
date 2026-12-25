const roles = ["Web Developer", "WordPress Expert", "Shopify Developer", "E-commerce Specialist"];
const typed = document.querySelector("#typed-role");
let roleIndex = 0;
let letterIndex = roles[0].length;
let deleting = true;
function typeRole() {
  if (!typed) return;
  const current = roles[roleIndex];
  if (deleting) {
    letterIndex--;
    typed.textContent = current.slice(0, letterIndex);
    if (letterIndex <= 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; window.setTimeout(typeRole, 320); return; }
    window.setTimeout(typeRole, 43);
  } else {
    const next = roles[roleIndex];
    letterIndex++;
    typed.textContent = next.slice(0, letterIndex);
    if (letterIndex >= next.length) { deleting = true; window.setTimeout(typeRole, 1750); return; }
    window.setTimeout(typeRole, 72);
  }
}
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) window.setTimeout(typeRole, 1750);

const menuButton = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");
menuButton?.addEventListener("click", () => {
  const expanded = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!expanded));
  menuButton.setAttribute("aria-label", expanded ? "Open navigation" : "Close navigation");
  navMenu.classList.toggle("open", !expanded);
});
navMenu?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navMenu.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
  menuButton?.setAttribute("aria-label", "Open navigation");
}));
document.addEventListener("keydown", event => {
  if (event.key === "Escape") { navMenu?.classList.remove("open"); menuButton?.setAttribute("aria-expanded", "false"); }
});

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); revealObserver.unobserve(entry.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
  revealItems.forEach(item => revealObserver.observe(item));
} else revealItems.forEach(item => item.classList.add("is-visible"));

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
filterButtons.forEach(button => button.addEventListener("click", () => {
  filterButtons.forEach(item => {
    const active = item === button;
    item.classList.toggle("active", active);
    item.setAttribute("aria-pressed", String(active));
  });
  const filter = button.dataset.filter;
  projectCards.forEach(card => {
    const matches = filter === "all" || card.dataset.category.split(" ").includes(filter);
    if (matches) {
      card.classList.remove("filtered-out", "is-filtering-out");
      requestAnimationFrame(() => card.classList.remove("is-filtering-out"));
    } else if (!card.classList.contains("filtered-out")) {
      card.classList.add("is-filtering-out");
      window.setTimeout(() => {
        const selected = document.querySelector(".filter-btn.active")?.dataset.filter;
        if (selected !== "all" && !card.dataset.category.split(" ").includes(selected)) card.classList.add("filtered-out");
        card.classList.remove("is-filtering-out");
      }, 220);
    }
  });
}));

// Add a verified destination for each concept before enabling its demo button.
const projectDemoUrls = {
  "North Studio": "", "Personal Portfolio": "", "Goodform Journal": "", "Everyday Objects": "",
  "Form & Fold": "", "Root & Ritual": "", "Meridian Works": "", "Signal Space": "",
  "Field / Farm": "", "Maison Noir": ""
};
document.querySelectorAll(".live-demo-button").forEach(button => button.addEventListener("click", () => {
  const url = projectDemoUrls[button.dataset.demo];
  const status = document.querySelector("#demo-status");
  if (!url) {
    status.textContent = `Live demo link for ${button.dataset.demo} is not set. Add its confirmed URL in js/main.js.`;
    return;
  }
  window.open(url, "_blank", "noopener,noreferrer");
}));
const dialog = document.querySelector("#project-dialog");
let activeProjectTitle = "";
document.querySelectorAll(".detail-button").forEach(button => button.addEventListener("click", () => {
  const [title, description, technologies] = button.dataset.project.split("|");
  const card = button.closest(".project-card");
  const preview = card?.querySelector(".project-art");
  activeProjectTitle = title;
  document.querySelector("#dialog-title").textContent = title;
  document.querySelector("#dialog-description").textContent = description;
  document.querySelector("#case-overview").textContent = description;
  document.querySelector("#dialog-tech").replaceChildren(...technologies.split(" · ").map(tech => {
    const tag = document.createElement("span"); tag.textContent = tech; return tag;
  }));
  document.querySelector("#case-tech").replaceChildren(...technologies.split(" · ").map(tech => {
    const tag = document.createElement("span"); tag.textContent = tech; return tag;
  }));
  const casePreview = document.querySelector("#dialog-preview");
  casePreview.replaceChildren(preview ? preview.cloneNode(true) : document.createTextNode("Add a project preview in index.html."));
  document.querySelector("#case-live-status").textContent = "Add the verified project URL in projectDemoUrls in js/main.js.";
  dialog.showModal();
}));
document.querySelector(".dialog-close")?.addEventListener("click", () => dialog.close());
dialog?.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
document.querySelector("#dialog-contact")?.addEventListener("click", () => dialog.close());
document.querySelector("#dialog-live-preview")?.addEventListener("click", () => {
  const url = projectDemoUrls[activeProjectTitle];
  const status = document.querySelector("#case-live-status");
  if (!url) {
    status.textContent = "Live preview URL not set. Add a verified URL in projectDemoUrls in js/main.js.";
    return;
  }
  window.open(url, "_blank", "noopener,noreferrer");
});

const testimonials = [
  { quote: "[Add an approved client quote about the project process here.]", name: "Client name", role: "Role · Company" },
  { quote: "[Add an approved client quote about the finished website here.]", name: "Client name", role: "Role · Company" },
  { quote: "[Add an approved client quote about working together here.]", name: "Client name", role: "Role · Company" }
];
let testimonialIndex = 0;
function showTestimonial(index) {
  testimonialIndex = (index + testimonials.length) % testimonials.length;
  const item = testimonials[testimonialIndex];
  document.querySelector("#quote-copy").textContent = item.quote;
  document.querySelector("#quote-name").textContent = item.name;
  document.querySelector("#quote-role").textContent = item.role;
  document.querySelector("#testimonial-index").textContent = `${String(testimonialIndex + 1).padStart(2, "0")} / ${String(testimonials.length).padStart(2, "0")}`;
}
document.querySelector("#testimonial-prev")?.addEventListener("click", () => showTestimonial(testimonialIndex - 1));
document.querySelector("#testimonial-next")?.addEventListener("click", () => showTestimonial(testimonialIndex + 1));

const contactEmail = "your.email@example.com"; // Replace with your real inquiry address.
document.querySelector("#contact-form")?.addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  const notice = document.querySelector("#form-notice");
  if (contactEmail === "your.email@example.com") {
    notice.textContent = "Add your real email address in js/main.js before using the form.";
    notice.classList.add("form-error");
    return;
  }
  const data = new FormData(form);
  const subject = encodeURIComponent(`[Portfolio inquiry] ${data.get("subject")}`);
  const body = encodeURIComponent(`Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`);
  window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
});

if (window.lucide) window.lucide.createIcons({ attrs: { "stroke-width": 1.7 } });





