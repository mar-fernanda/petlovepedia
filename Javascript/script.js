const botonMapa = document.getElementById("btneventos");
const imagen = document.getElementById("imagen");
botonMapa.addEventListener("click", () => {
    if (imagen.src.includes("Multimedia/mapa-1.png")) {
    imagen.src = "Multimedia/mapa-2.png";
    } else {
    imagen.src = "Multimedia/mapa-1.png";
    }
});
const botonEvento = document.querySelector(".btnevento");
botonEvento.addEventListener("click", () => {
    alert("Evento creado");
});
const inputBuscar = document.getElementById("buscar");
const btnBuscar = document.getElementById("btnBuscar");
const selectOrdenar = document.getElementById("ordenar");
inputBuscar.addEventListener("focus", () => {
    inputBuscar.placeholder = "";
});
inputBuscar.addEventListener("blur", () => {
    if (inputBuscar.value === "") {
    inputBuscar.placeholder = "Buscar eventos";
    }
});
const botones = document.querySelectorAll(".btnasistentes");
const numeros = document.querySelectorAll(".numero");
botones.forEach((btn, index) => {
    btn.addEventListener("click", () => {
    numeros[index].textContent = parseInt(numeros[index].textContent) + 1;
    });
});