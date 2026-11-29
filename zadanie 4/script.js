const motyw = document.getElementById("motyw");
const przycisk = document.getElementById("przycisk");
const umiejetnosci = document.getElementById("umiejetnosci");
const komunikat = document.getElementById("komunikat");
motyw.addEventListener("click", function() {
    document.body.classList.toggle("ciemny");
});
przycisk.addEventListener("click", function() {
    if (umiejetnosci.hidden) {
        umiejetnosci.hidden = false;
        przycisk.textContent = "Ukryj umiejętności";
    } else {
        umiejetnosci.hidden = true;
        przycisk.textContent = "Pokaż umiejętności";
    }
    przycisk.setAttribute("aria-expanded", String(!umiejetnosci.hidden));
});
function wyswietl(id, dane, znacznik) {
    const sekcja = document.getElementById(id);
    for (const tekst of dane) {
        const element = document.createElement(znacznik);
        element.textContent = tekst;
        sekcja.appendChild(element);
    }
}
async function wczytajCV() {
    try {
        const odpowiedz = await fetch('./cv.json');
        if (!odpowiedz.ok) {
            throw new Error("Błąd pobierania danych");
        }
        const dane = await odpowiedz.json();
        wyswietl("kontakt", dane.kontakt, "p");
        wyswietl("umiejetnosci", dane.umiejetnosci, "li");
        wyswietl("jezyki", dane.jezyki, "p");
        komunikat.hidden = true;
    } catch (blad) {
        komunikat.textContent = "Nie udało się pobrać lub odczytać danych CV.";
    }
}
wczytajCV();