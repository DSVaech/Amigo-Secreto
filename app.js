// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let listaNombres = []

function agregarAmigo(){
    let nombreAmigo = document.getElementById("amigo").value

    if (nombreAmigo !== "") {
        listaNombres.push(nombreAmigo)
    } else {
        alert("Por favor, inserte un nombre")
    }
    actualizarLista()
    limpiarCaja()
}

function actualizarLista(){
    let lista = document.getElementById("listaAmigos")

    // Limpiar
    lista.innerHTML = ""

    // Iterar sobre el arreglo
    listaNombres.forEach(element => {

        // Crear elemento li
        let item = document.createElement("li")

        item.textContent = element
        lista.appendChild(item)
    })

}

function sortearAmigo(){
    let sizeLista = listaNombres.length;

    if (sizeLista > 0) {
        let numeroAleatorio = Math.floor(Math.random() * sizeLista);
        let amigoSorteado = listaNombres[numeroAleatorio];

        // Usar asignarTextoElemento para mostrar el resultado
        asignarTextoElemento("resultado", `El amigo sorteado es: ${amigoSorteado}`);
    } else {
        asignarTextoElemento("resultado", "No hay amigos en la lista para sortear");
    }
}

function limpiarCaja(){
    document.querySelector("#amigo").value = "";
}

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.getElementById(elemento);
    elementoHTML.innerHTML = texto;
}