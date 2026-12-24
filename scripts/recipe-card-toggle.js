document.querySelectorAll(".recipe-card").forEach((card) => {
    card.addEventListener("click", (event) => {
        if (event.target.closest(".accordion")) return;

        const panels = Array.from(card.querySelectorAll(".accordion-collapse"));
        const shouldClose = panels.some((panel) =>
            panel.classList.contains("show") ||
            panel.classList.contains("collapsing")
        );

        panels.forEach((panel) => {
            const collapse = bootstrap.Collapse.getOrCreateInstance(panel, { toggle: false });
            if (shouldClose) {
                collapse.hide();
            } else {
                collapse.show();
            }
        });
    });
});
