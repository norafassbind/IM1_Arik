document.addEventListener("DOMContentLoaded", () => {
    const nav = document.querySelector(".hauptnav");
    const button = document.querySelector(".menu-toggle");
    if (!nav || !button) return;

    const setMenu = (offen) => {
        nav.classList.toggle("menu-offen", offen);
        button.setAttribute("aria-expanded", offen);
        button.setAttribute("aria-label", offen ? "Menü schliessen" : "Menü öffnen");
    };

    button.addEventListener("click", () => {
        setMenu(!nav.classList.contains("menu-offen"));
    });

    // Schliessen bei Klick ausserhalb oder mit Escape
    document.addEventListener("click", (e) => {
        if (!nav.contains(e.target)) setMenu(false);
    });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") setMenu(false);
    });
});
