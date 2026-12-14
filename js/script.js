
// SELECTION DES ELEMENTS

const categoryButtons = document.querySelectorAll(
    ".menu-categories button"
);

const menuItems = document.querySelectorAll(
    ".menu-item"
);


// EVENEMENT SUR LES BOUTONS

categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        // RECUPERER LA CATEGORIE
        const category = button.dataset.category;

        // AFFICHER OU MASQUER LES PLATS
        menuItems.forEach(item => {

            const itemCategory = item.dataset.category;

            if (
                category === "all" ||
                category === itemCategory
            ) {
                item.classList.remove("d-none");
            } else {
                item.classList.add("d-none");
            }

        });


        // GERER LE BOUTON ACTIF
        categoryButtons.forEach(btn => {

            btn.classList.remove("btn-warning", "active");
            btn.classList.add("btn-outline-dark");

        });

        button.classList.remove("btn-outline-dark");
        button.classList.add("btn-warning", "active");

    });

});


// GESTION DU FORMULAIRE DE RESERVATION

const reservationForm = document.querySelector("#reservationForm");

const reservationMessage = document.querySelector("#reservationMessage");

reservationForm.addEventListener("submit", function(event) {

    // Empêcher le rechargement de la page
    event.preventDefault();

    // Récupérer les informations du formulaire
    const nom = document.querySelector("#nom").value;

    const telephone = document.querySelector("#telephone").value;

    const date = document.querySelector("#date").value;

    const heure = document.querySelector("#heure").value;

    // Afficher le message
    reservationMessage.textContent =
        `Merci ${nom} ! Votre demande de réservation a été prise en compte. Nous vous contacterons au ${telephone} pour confirmer votre réservation du ${date} à ${heure}.`;

    // Afficher le message
    reservationMessage.classList.remove("d-none");

    // Réinitialiser le formulaire
    reservationForm.reset();

});


// GESTION DU FORMULAIRE DE CONTACT

const contactForm = document.querySelector("#contactForm");

const contactMessage = document.querySelector("#contactMessage");

contactForm.addEventListener("submit", function(event) {

    // Empêcher le rechargement de la page
    event.preventDefault();

    // Récupérer le nom du visiteur
    const nom = document.querySelector("#contactNom").value;

    // Afficher un message
    contactMessage.textContent =
        `Merci ${nom} ! Votre message a été pris en compte.`;

    // Afficher le message
    contactMessage.classList.remove("d-none");

    // Vider le formulaire
    contactForm.reset();

});


// FERMETURE AUTOMATIQUE DU MENU MOBILE

const navbarCollapse = document.querySelector("#navbarRestaurant");

const navbarLinks = document.querySelectorAll(
    "#navbarRestaurant .nav-link"
);

navbarLinks.forEach(link => {

    link.addEventListener("click", function() {

        if (
            navbarCollapse &&
            navbarCollapse.classList.contains("show")
        ) {

            const menu = bootstrap.Collapse.getOrCreateInstance(
                navbarCollapse
            );

            menu.hide();

        }

    });

});


// BOUTON RETOUR EN HAUT

const backToTop = document.querySelector("#backToTop");

// Détecter le défilement
window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {

        backToTop.style.display = "flex";

    } else {

        backToTop.style.display = "none";

    }

});

// Retourner en haut au clic
backToTop.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// ANIMATION AU DEFILEMENT

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(function(entries) {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("active");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

// Observer chaque élément
revealElements.forEach(element => {

    observer.observe(element);

});


// DATE MINIMALE DE RESERVATION

const reservationDate = document.querySelector("#date");

if (reservationDate) {

    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    const formattedDate = `${year}-${month}-${day}`;

    reservationDate.min = formattedDate;

}
