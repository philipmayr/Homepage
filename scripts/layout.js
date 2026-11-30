function updateNavbar() {
    const collapse = document.querySelector(".navbar-collapse");
    const nav = document.querySelector(".navbar-nav");

    if (!collapse || !nav) return;

    const fits = nav.scrollWidth <= collapse.clientWidth;

    collapse.style.justifyContent =
        fits ? "center" : "flex-start";
}

function updateFade() {
    const nav = document.querySelector(".navbar-collapse");

    if (!nav) return;

    const maxScroll = nav.scrollWidth - nav.clientWidth;

    if (maxScroll <= 0) {
        nav.style.webkitMaskImage = "none";
        nav.style.maskImage = "none";
        return;
    }

    const progress = nav.scrollLeft / maxScroll;

    const maxFade = 11.1;
    const minFade = maxFade / 6;

    const leftFade =
        progress <= 0.001
            ? 0
            : minFade +
            (maxFade - minFade) * progress * progress;

    const rightFade =
        progress >= 0.999
            ? 0
            : minFade +
            (maxFade - minFade) * (1 - progress) * (1 - progress);

    const mask = `
        linear-gradient(
            to right,
            transparent 0%,
            black ${leftFade}%,
            black ${100 - rightFade}%,
            transparent 100%
        )
    `;

    nav.style.webkitMaskImage = mask;
    nav.style.maskImage = mask;
}

function positionHomepage() {
    if (!document.body.classList.contains("homepage")) return;

    const card = document.querySelector(".homepage-card");
    const navbar = document.querySelector(".child-navbar");

    if (!card || !navbar) return;

    const rect = card.getBoundingClientRect();

    const desiredTop = window.innerHeight / 3;
    const offset = desiredTop - rect.top;

    card.style.transform = `translateY(${offset}px)`;
    navbar.style.transform = `translateY(${offset}px)`;
}

window.addEventListener("load", () => {
    updateNavbar();
    updateFade();
    positionHomepage();

    document
        .querySelectorAll(".card")
        .forEach(el => el.classList.add("ready"));

    const nav = document.querySelector(".navbar-collapse");

    if (nav) {
        nav.addEventListener("scroll", updateFade);
    }
});

window.addEventListener("resize", () => {
    updateNavbar();
    updateFade();
    positionHomepage();
});