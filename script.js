function mostrarInfo(tipo) {

    const detalle = document.getElementById("detalle");

    if (tipo === "origen") {
        detalle.innerHTML =
        "📍 Rodríguez de Mendoza, Perú<br>Altura ideal para café de especialidad.";
    }

    if (tipo === "perfil") {
        detalle.innerHTML =
        "🍊 Notas cítricas, panela y frutos rojos.<br>Acidez balanceada.";
    }

    if (tipo === "proceso") {
        detalle.innerHTML =
        "💧 Proceso lavado<br>Molienda media — ideal para filtrados.";
    }
}
document.getElementById("imagenCafe").addEventListener("click", () => {
    alert("☕ RITÜ — Café de origen peruano premium");
});