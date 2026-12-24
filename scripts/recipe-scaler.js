(() => {
    const fractionGlyphs = {
        "1/2": "½",
        "1/3": "⅓",
        "2/3": "⅔",
        "1/4": "¼",
        "3/4": "¾",
        "1/5": "⅕",
        "2/5": "⅖",
        "3/5": "⅗",
        "4/5": "⅘",
        "1/6": "⅙",
        "5/6": "⅚",
        "1/8": "⅛",
        "3/8": "⅜",
        "5/8": "⅝",
        "7/8": "⅞"
    };

    function formatAmount(amount) {
        const roundedAmount = Math.round(amount * 10000) / 10000;
        const whole = Math.floor(roundedAmount);
        const remainder = roundedAmount - whole;

        if (remainder < 0.005) {
            return String(whole);
        }

        let closestNumerator = 0;
        let closestDenominator = 1;
        let closestDifference = Infinity;

        for (let denominator = 2; denominator <= 16; denominator += 1) {
            for (let numerator = 1; numerator < denominator; numerator += 1) {
                const difference = Math.abs(remainder - numerator / denominator);

                if (difference < closestDifference) {
                    closestNumerator = numerator;
                    closestDenominator = denominator;
                    closestDifference = difference;
                }
            }
        }

        if (closestDifference <= 0.005) {
            const fraction = `${closestNumerator}/${closestDenominator}`;
            const formattedFraction = fractionGlyphs[fraction] || fraction;
            return whole > 0 ? `${whole} ${formattedFraction}` : formattedFraction;
        }

        return roundedAmount.toFixed(2).replace(/\.?0+$/, "");
    }

    function formatQuantity(element, multiplier) {
        const scaledAmount = Number(element.dataset.baseAmount) * multiplier;
        const unit = element.dataset.unit;
        const plural = scaledAmount > 1.00001 ? "s" : "";
        element.textContent = `${formatAmount(scaledAmount)} ${unit}${plural}`;
    }

    document.querySelectorAll(".recipe-card").forEach((card) => {
        const scaler = card.querySelector(".recipe-scaler");
        if (!scaler) return;

        const buttons = Array.from(scaler.querySelectorAll("[data-scale]"));
        const customButton = scaler.querySelector('[data-scale="custom"]');
        const customPanel = scaler.querySelector(".custom-scale-input");
        const customInput = scaler.querySelector(".custom-scale-value");
        const errorMessage = scaler.querySelector(".scale-error");
        const announcement = scaler.querySelector(".scale-announcement");
        const ingredientAmounts = card.querySelectorAll(".scaled-amount");
        const yieldAmount = card.querySelector(".scaled-yield");
        const recipeName = card.querySelector(".card-title").textContent.trim();
        let currentMultiplier = 1;
        let lastCustomMultiplier = 4;

        function setActiveButton(selectedButton) {
            buttons.forEach((button) => {
                const active = button === selectedButton;
                button.classList.toggle("btn-secondary", active);
                button.classList.toggle("btn-outline-secondary", !active);
                button.setAttribute("aria-pressed", String(active));
            });
        }

        function applyMultiplier(multiplier) {
            currentMultiplier = multiplier;
            ingredientAmounts.forEach((element) => formatQuantity(element, multiplier));
            formatQuantity(yieldAmount, multiplier);
            announcement.textContent =
                `${recipeName} scaled to ${formatAmount(multiplier)} times. ` +
                `Makes ${yieldAmount.textContent}.`;
            errorMessage.hidden = true;
            customInput.removeAttribute("aria-invalid");
        }

        function updateCustomButton(multiplier) {
            const formattedMultiplier = formatAmount(multiplier);
            customButton.textContent = `${formattedMultiplier.replace(/\s/g, "")}×`;
            customButton.setAttribute(
                "aria-label",
                `Custom multiplier ${formattedMultiplier} times; select to edit.`
            );
        }

        buttons.forEach((button) => {
            button.addEventListener("click", () => {
                if (button.dataset.scale === "custom") {
                    customPanel.hidden = false;
                    customInput.value = String(lastCustomMultiplier);
                    setActiveButton(button);
                    applyCustomMultiplier();
                    customInput.focus();
                    return;
                }

                customPanel.hidden = true;
                customButton.textContent = "Other";
                customButton.removeAttribute("aria-label");
                setActiveButton(button);
                applyMultiplier(Number(button.dataset.scale));
            });
        });

        function applyCustomMultiplier() {
            const multiplier = customInput.valueAsNumber;
            if (!Number.isFinite(multiplier) || multiplier < 0.1 || multiplier > 100) {
                errorMessage.textContent = "Enter a multiplier from 0.1 to 100.";
                errorMessage.hidden = false;
                customInput.setAttribute("aria-invalid", "true");
                return;
            }

            applyMultiplier(multiplier);
            lastCustomMultiplier = multiplier;
            updateCustomButton(multiplier);
        }

        customInput.addEventListener("input", applyCustomMultiplier);
    });
})();
