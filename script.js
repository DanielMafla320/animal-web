// Modo oscuro / claro
function cambiarTema() {
    document.body.classList.toggle("dark-mode");
}

// Mostrar / ocultar información extra
function mostrarInfo() {
    var info = document.getElementById("infoExtra");

    if (info.style.display === "none") {
        info.style.display = "block";
    } else {
        info.style.display = "none";
    }
}
