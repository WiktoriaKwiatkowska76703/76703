const motyw = document.getElementById("motyw");
const przycisk = document.getElementById("przycisk");
const umiejetnosci = document.getElementById("umiejetnosci");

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
});