var carrito = JSON.parse(localStorage.getItem("carrito")) || [];

function agregar(nombre, precio, id) {

    var cantidad = Number(document.getElementById(id).value);

    if (cantidad > 0) {

        carrito.push({
            nombre: nombre,
            precio: precio,
            cantidad: cantidad
        });

        localStorage.setItem("carrito", JSON.stringify(carrito));

        alert("Producto agregado al carrito");

    } else {

        alert("Escribe una cantidad válida");

    }
}

function mostrar() {

    var lista = document.getElementById("lista");

    if (lista == null) {
        return;
    }

    var total = 0;

    lista.innerHTML = "";

    for (var i = 0; i < carrito.length; i++) {

        var subtotal = carrito[i].precio * carrito[i].cantidad;

        lista.innerHTML += "<li>" +
        carrito[i].nombre +
        " - Cantidad: " + carrito[i].cantidad +
        " - Precio: $" + subtotal +
        "</li>";

        total = total + subtotal;
    }

    document.getElementById("total").innerHTML = "Total: $" + total;
}

function vaciar() {

    carrito = [];

    localStorage.removeItem("carrito");

    mostrar();

    document.getElementById("detalle").innerHTML = "";
    document.getElementById("totalTicket").innerHTML = "";

}

function generarTicket() {

    var detalle = document.getElementById("detalle");
    var totalTicket = document.getElementById("totalTicket");

    var total = 0;

    detalle.innerHTML = "";

    if (carrito.length == 0) {

        alert("Tu carrito está vacío");
        return;

    }

    for (var i = 0; i < carrito.length; i++) {

        var subtotal = carrito[i].precio * carrito[i].cantidad;

        detalle.innerHTML += "<p>" +
        carrito[i].nombre +
        " x " + carrito[i].cantidad +
        " = $" + subtotal +
        "</p>";

        total = total + subtotal;
    }

    document.getElementById("fecha").innerHTML =
    "Fecha: " + new Date().toLocaleDateString();

    totalTicket.innerHTML = "Total a pagar: $" + total;

    alert("Ticket generado correctamente");

}

mostrar();