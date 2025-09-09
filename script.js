window.addEventListener("load", () => {
    const poema = document.getElementById("poema");
    setTimeout(() => {
        poema.style.opacity = 1;
    }, 1500);
});

function mostrarFirma() {
    const firma = document.getElementById("firma");
    firma.style.opacity = 1;
}
