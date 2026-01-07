// Si l'utilisateur descend de plus de 50 pixels,il active "scrolled" qui change l'apparence du header
window.addEventListener("scroll", function () {
    const header = document.querySelector("header");
    header.classList.toggle("scrolled", window.scrollY > 50);
});

//Permet d'ouvrir et de fermer le volet de navigation sur téléphone
// Au clic sur l'icône ☰, on ajoute ou on retire la classe "show"
const toggle = document.querySelector(".menu");
const nav = document.querySelector("nav ul");


toggle.addEventListener("click", () => {
    nav.classList.toggle("show");
});

//Elles permettent d'afficher ou de masquer n'importe quel élément de type Popup 
function openPopup(id) {
    document.getElementById(id).style.display = "block";
}

function closePopup(id) {
    document.getElementById(id).style.display = "none";
}
