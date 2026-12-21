
// ==================================
// 1. MODE SOMBRE / MODE CLAIR
// ==================================

const darkModeBtn = document.getElementById("dark-mode-btn");

darkModeBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        darkModeBtn.textContent = "Mode clair";
    } else {
        darkModeBtn.textContent = "Mode sombre";
    }

});


// ==================================
// 2. RETOUR EN HAUT
// ==================================

const topBtn = document.getElementById("top-btn");

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {
        topBtn.hidden = false;
    } else {
        topBtn.hidden = true;
    }

});

topBtn.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
