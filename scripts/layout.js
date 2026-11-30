function updateNavbar() {
    const collapse = document.querySelector(".navbar-collapse");
    const nav = document.querySelector(".navbar-nav");

    if (!collapse || !nav) return;

    const fits = nav.scrollWidth <= collapse.clientWidth;

    collapse.style.justifyContent =
        fits ? "center" : "flex-start";
}

window.addEventListener("load", () => {
    updateNavbar();

    document
        .querySelectorAll(".card")
        .forEach(el => el.classList.add("ready"));
});

const nav = document.querySelector(".navbar-collapse");

function updateFade() {
    nav.classList.toggle("at-start", nav.scrollLeft <= 1);

    nav.classList.toggle(
        "at-end",
        nav.scrollLeft + nav.clientWidth >= nav.scrollWidth - 1
    );
}

window.addEventListener("load", updateFade);
window.addEventListener("resize", updateFade);
nav.addEventListener("scroll", updateFade);

window.addEventListener("load", () => {
    if (!document.body.classList.contains("homepage")) return;

    const card = document.querySelector(".homepage-card");
    const navbar = document.querySelector(".child-navbar");

    const rect = card.getBoundingClientRect();

    const desiredTop = window.innerHeight / 3;
    const offset = desiredTop - rect.top;

    card.style.transform = `translateY(${offset}px)`;
    navbar.style.transform = `translateY(${offset}px)`;
});