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

window.addEventListener("resize", updateNavbar);