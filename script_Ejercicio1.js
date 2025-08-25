//Cambio de Titulo
document.getElementById("titulo").textContent = "¡Manipulación del DOM!";
//Cambio de Color de Parrafos
parrafos = document.querySelectorAll(".parrafo");
parrafos.forEach(parrafo => {
    parrafo.style.color = "blue";
})
//Cambio del Primer ELemento
lista = document.getElementById("lista");
lista.querySelector("li").textContent = "Elemento Modificado";
