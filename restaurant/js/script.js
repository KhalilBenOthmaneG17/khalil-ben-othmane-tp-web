
// ===============================
// 1. MENU MOBILE
// ===============================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Fermer le menu après un clic sur un lien

const links = document.querySelectorAll(".nav-links a");

links.forEach(function(link) {

    link.addEventListener("click", function() {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    });

});



// ===============================
// 2. RESERVATION FORM
// ===============================

const reservationForm = document.getElementById("reservation-form");

reservationForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const nom = document.getElementById("nom").value.trim();
    const telephone = document.getElementById("telephone").value.trim();
    const date = document.getElementById("date").value;
    const personnes = document.getElementById("personnes").value;

    const message = document.getElementById("form-message");

    if (nom === "" || telephone === "" || date === "" || personnes === "") {

        message.textContent = "Veuillez remplir tous les champs.";
        message.style.color = "red";

        return;
    }

    // Vérification du numéro de téléphone
    const telephoneValide = /^\+?[0-9\s-]{8,15}$/.test(telephone);

    if (!telephoneValide) {

        message.textContent = "Veuillez saisir un numéro de téléphone valide.";
        message.style.color = "red";

        return;
    }

    // Vérification de la date
    const dateReservation = new Date(date + "T00:00:00");
    const aujourdHui = new Date();
    aujourdHui.setHours(0, 0, 0, 0);

    if (dateReservation < aujourdHui) {

        message.textContent = "Veuillez choisir une date valide.";
        message.style.color = "red";

        return;
    }

    message.textContent =
        "Merci " + nom + " ! Votre demande de réservation a été enregistrée.";

    message.style.color = "green";

    reservationForm.reset();

});


// ===============================
// 3. BACK TO TOP
// ===============================

const backToTop = document.getElementById("back-to-top");

// Afficher le bouton après le défilement

window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }

});

// Retourner en haut de la page

backToTop.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
