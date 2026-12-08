// Définir le contenu du menu avec animation subtile
const menuContent = `
<nav class="menu">
    <ul>
        <li><a href="https://filedn.eu/llN3kr5vmyEBPIWCwFj3O6h/index.html" class="active">Accueil</a></li>
        <li><a href="https://filedn.eu/llN3kr5vmyEBPIWCwFj3O6h/proget/index.html">Menu Rapide</a></li>
        <li><a href="https://filedn.eu/llN3kr5vmyEBPIWCwFj3O6h/aliatoires/index.html">Aleatoire</a></li>
        <li><a href="https://filedn.eu/llN3kr5vmyEBPIWCwFj3O6h/Les_Bannieres_De_Pascal/index.html">Mes Bannieres</a></li>
        <li><a href="https://filedn.eu/llN3kr5vmyEBPIWCwFj3O6h/Musique_Finale_Pascal/index.html">Musique Pascal</a></li>
        <li><a href="https://filedn.eu/llN3kr5vmyEBPIWCwFj3O6h/menusociaux/index.html">Menu Sociaux</a></li>
        <li><a href="https://filedn.eu/llN3kr5vmyEBPIWCwFj3O6h/Mes-videos-Arts/index.html">Mon Arts</a></li>
        <li><a href="https://filedn.eu/llN3kr5vmyEBPIWCwFj3O6h/Video_En_Ligne/index.html">Video en ligne</a></li>
        <li><a href="https://filedn.eu/llN3kr5vmyEBPIWCwFj3O6h/clipenligne/index.html">Clips Video</a></li>
        <li><a href="https://filedn.eu/llN3kr5vmyEBPIWCwFj3O6h/De_Folie_De_Pascal/index.html">Folie De Pascal</a></li>
        <li><a href="https://filedn.eu/llN3kr5vmyEBPIWCwFj3O6h/Optical_Full_Life/index.htm">Illution Optique</a></li>
    </ul>
</nav>
`;

// Insérer le menu dans le <header> avec une touche d'élégance
document.addEventListener("DOMContentLoaded", function () {
    const header = document.querySelector("header");
    if (header) {
        header.innerHTML = menuContent + header.innerHTML;
    }
});