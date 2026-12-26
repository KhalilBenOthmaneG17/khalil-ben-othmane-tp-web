

// ======================================
// RECUPERATION DES ELEMENTS HTML
// ======================================

const valueInput = document.getElementById("value");
const fromUnit = document.getElementById("from-unit");
const toUnit = document.getElementById("to-unit");

const convertBtn = document.getElementById("convert-btn");
const swapBtn = document.getElementById("swap-btn");
const clearBtn = document.getElementById("clear-btn");

const result = document.getElementById("result");
const resultUnit = document.getElementById("result-unit");
const errorMessage = document.getElementById("error-message");

const historyList = document.getElementById("history-list");
const clearHistoryBtn = document.getElementById("clear-history-btn");

const categoryButtons = document.querySelectorAll(".category-btn");


// ======================================
// UNITES DISPONIBLES
// ======================================

const units = {
    length: [
        { value: "m", label: "Mètre (m)" },
        { value: "km", label: "Kilomètre (km)" },
        { value: "cm", label: "Centimètre (cm)" },
        { value: "mm", label: "Millimètre (mm)" }
    ],

    weight: [
        { value: "kg", label: "Kilogramme (kg)" },
        { value: "g", label: "Gramme (g)" },
        { value: "mg", label: "Milligramme (mg)" },
        { value: "t", label: "Tonne (t)" }
    ],

    temperature: [
        { value: "C", label: "Celsius (°C)" },
        { value: "F", label: "Fahrenheit (°F)" },
        { value: "K", label: "Kelvin (K)" }
    ]
};

let currentCategory = "length";


// ======================================
// HISTORIQUE
// ======================================

let conversionHistory = [];

try {
    conversionHistory = JSON.parse(
        localStorage.getItem("unitify-history")
    ) || [];
} catch (error) {
    conversionHistory = [];
}

function displayHistory() {
    historyList.innerHTML = "";

    if (conversionHistory.length === 0) {
        historyList.innerHTML =
            '<p class="empty-history">Aucune conversion pour le moment.</p>';
        return;
    }

    conversionHistory.forEach(item => {
        const historyItem = document.createElement("div");
        historyItem.className = "history-item";

        const description = document.createElement("span");
        description.textContent = item.conversion;

        const answer = document.createElement("strong");
        answer.textContent = item.result;

        historyItem.appendChild(description);
        historyItem.appendChild(answer);

        historyList.appendChild(historyItem);
    });
}

function addToHistory(conversion, convertedResult) {
    conversionHistory.unshift({
        conversion: conversion,
        result: convertedResult
    });

    conversionHistory = conversionHistory.slice(0, 10);

    localStorage.setItem(
        "unitify-history",
        JSON.stringify(conversionHistory)
    );

    displayHistory();
}

clearHistoryBtn.addEventListener("click", () => {
    conversionHistory = [];
    localStorage.removeItem("unitify-history");
    displayHistory();
});


// ======================================
// CHANGER LES UNITES
// ======================================

function updateUnits() {
    const selectedUnits = units[currentCategory];

    fromUnit.innerHTML = "";
    toUnit.innerHTML = "";

    selectedUnits.forEach(unit => {
        const option1 = document.createElement("option");
        option1.value = unit.value;
        option1.textContent = unit.label;

        const option2 = document.createElement("option");
        option2.value = unit.value;
        option2.textContent = unit.label;

        fromUnit.appendChild(option1);
        toUnit.appendChild(option2);
    });

    toUnit.selectedIndex = 1;

    result.textContent = "0";
    resultUnit.textContent = "";
    errorMessage.textContent = "";
}


// ======================================
// CONVERSION LONGUEUR ET MASSE
// ======================================

function convertStandard(value, from, to, factors) {
    return value * factors[from] / factors[to];
}


// ======================================
// CONVERSION TEMPERATURE
// ======================================

function convertTemperature(value, from, to) {
    let celsius;

    if (from === "C") {
        celsius = value;
    } else if (from === "F") {
        celsius = (value - 32) * 5 / 9;
    } else {
        celsius = value - 273.15;
    }

    if (to === "C") {
        return celsius;
    } else if (to === "F") {
        return celsius * 9 / 5 + 32;
    } else {
        return celsius + 273.15;
    }
}


// ======================================
// EFFECTUER LA CONVERSION
// ======================================

function convertValue(saveHistory = false) {

    const inputValue = valueInput.value.trim();

    errorMessage.textContent = "";

    if (inputValue === "" || !Number.isFinite(Number(inputValue))) {
        result.textContent = "—";
        resultUnit.textContent = "";
        errorMessage.textContent =
            "Veuillez entrer une valeur numérique valide.";
        return;
    }

    const value = Number(inputValue);
    const from = fromUnit.value;
    const to = toUnit.value;

    let convertedValue;

    if (currentCategory === "length") {

        const factors = {
            m: 1,
            km: 1000,
            cm: 0.01,
            mm: 0.001
        };

        convertedValue = convertStandard(value, from, to, factors);

    } else if (currentCategory === "weight") {

        const factors = {
            kg: 1,
            g: 0.001,
            mg: 0.000001,
            t: 1000
        };

        convertedValue = convertStandard(value, from, to, factors);

    } else {

        convertedValue = convertTemperature(value, from, to);

        let celsius;

        if (from === "C") {
            celsius = value;
        } else if (from === "F") {
            celsius = (value - 32) * 5 / 9;
        } else {
            celsius = value - 273.15;
        }

        if (celsius < -273.15) {
            result.textContent = "—";
            resultUnit.textContent = "";
            errorMessage.textContent =
                "La température ne peut pas être inférieure au zéro absolu.";
            return;
        }
    }

    const roundedValue = Number(convertedValue.toFixed(6));

    const formattedResult = roundedValue.toLocaleString("fr-FR", {
        maximumFractionDigits: 6
    });

    result.textContent = formattedResult;

    const selectedUnit = units[currentCategory].find(
        unit => unit.value === to
    );

    resultUnit.textContent = selectedUnit.label;

    // Enregistrer uniquement les conversions demandées
    if (saveHistory) {
        const fromLabel = fromUnit.options[fromUnit.selectedIndex].text;
        const toLabel = toUnit.options[toUnit.selectedIndex].text;

        addToHistory(
            `${value} ${fromLabel} → ${toLabel}`,
            `${formattedResult} ${selectedUnit.label}`
        );
    }

} // FIN DE LA FONCTION convertValue


// ======================================
// CHANGER DE CATEGORIE
// ======================================

categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        categoryButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        currentCategory = button.dataset.category;

        updateUnits();
    });

});


// ======================================
// INVERSER LES UNITES
// ======================================

swapBtn.addEventListener("click", () => {

    const temporaryValue = fromUnit.value;

    fromUnit.value = toUnit.value;
    toUnit.value = temporaryValue;

    if (valueInput.value.trim() !== "") {
        convertValue(true);
    }

});


// ======================================
// BOUTON CONVERTIR
// ======================================

convertBtn.addEventListener("click", () => {
    convertValue(true);
});


// ======================================
// CONVERSION AUTOMATIQUE
// ======================================

valueInput.addEventListener("input", () => {

    if (valueInput.value.trim() !== "") {
        convertValue(false);
    } else {
        result.textContent = "0";
        resultUnit.textContent = "";
        errorMessage.textContent = "";
    }

});

fromUnit.addEventListener("change", () => {
    if (valueInput.value.trim() !== "") {
        convertValue(false);
    }
});

toUnit.addEventListener("change", () => {
    if (valueInput.value.trim() !== "") {
        convertValue(false);
    }
});


// ======================================
// EFFACER LES CHAMPS
// ======================================

clearBtn.addEventListener("click", () => {

    valueInput.value = "";
    result.textContent = "0";
    resultUnit.textContent = "";
    errorMessage.textContent = "";

});


// ======================================
// INITIALISATION
// ======================================

updateUnits();
displayHistory();
