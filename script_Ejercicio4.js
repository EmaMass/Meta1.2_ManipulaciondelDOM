//Cambiar el text size del titulo a 48px
titulo = document.getElementById("titulo");
titulo.style.fontSize = "48px";

//Agregar un borde rojo a nuestro primer parrafo
primerParrafo = document.querySelector(".parrafo");
primerParrafo.style.border = "red solid 2px";

//Mostrar los elementos de la lista en una linea horizontal
lista = document.getElementById("lista");
elementos = lista.querySelectorAll("li");
elementos.forEach(elemento => {
    elemento.style.display = "inline-block";
    elemento.style.marginRight = "20px"
});