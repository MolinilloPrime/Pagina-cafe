alert ("Hola caracola")


const pedidos = [];

function pedirCafe(nombre) {

    // Añadir el café al array
    pedidos.push(nombre);

    // Mostrar el mensaje
    const mensaje = document.getElementById("mensaje");

    if (pedidos.length === 0) {
        mensaje.textContent = "Todavía no has pedido nada.";
    } else {
        mensaje.textContent = "¡Tu pedido se ha añadido correctamente!";
    }

    // Actualizar el número de pedidos
    document.getElementById("total").textContent = pedidos.length;

    // Mostrar la lista de pedidos
    const lista = document.getElementById("listaPedidos");

    lista.innerHTML = "";

    for (let i = 0; i < pedidos.length; i++) {

        const elemento = document.createElement("li");

        elemento.textContent = pedidos[i];

        lista.appendChild(elemento);
    }

}
