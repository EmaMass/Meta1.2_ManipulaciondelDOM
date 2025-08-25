//La funcion tomada de la practica para generar el color aleatorio
function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

//Cambio de Titulo
document.getElementById("titulo").textContent = "¡Manipulación del DOM!";
//Cambio del Primer ELemento
lista = document.getElementById("lista");
lista.querySelector("li").textContent = "Elemento Modificado";

//Ejercicio 2
//Agregar Elemento 3 a la lista paso a paso para evitar problemas
nuevoElemento = document.createElement("li"); 
nuevoElemento.textContent = "Elemento 3";       
lista.appendChild(nuevoElemento);
//Crear un parrafo nuevo y insertarlo al despues del segundo
nuevoParrafo = document.createElement("p");
nuevoParrafo.textContent = "Este es un párrafo nuevo";     
nuevoParrafo.classList.add("parrafo");
document.body.insertBefore(nuevoParrafo,lista)
//Eliminar el segundo elemento de la lista
elementosLista = lista.querySelectorAll("li");
elementosLista[1].remove()
//Cambio de Color de Parrafos (Movido al final para que el nuevo parrafo sea afectado por el cambio de color)
parrafos = document.querySelectorAll(".parrafo");
parrafos.forEach(parrafo => {
    parrafo.style.color = "blue";
})
//Ejercicio 3 
//Agregar un manejador de eventos al boton para cambiar el color del fondo de la pagina. 
boton = document.getElementById("boton");
boton.addEventListener("click", () => {
    document.body.style.backgroundColor = getRandomColor();
})