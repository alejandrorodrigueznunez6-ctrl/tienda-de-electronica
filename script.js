let carrito = [];
let totalPagar = 0;

// Número de teléfono de tu tienda
const miTelefono = "526465209347";

function agregarAlCarrito(nombre, precio) {
    carrito.push({ nombre, precio });
    actualizarInterfaz();
}

function actualizarInterfaz() {
    const listaHTML = document.getElementById('elementos-carrito');
    const totalHTML = document.getElementById('total');
    const ofertaTexto = document.getElementById('descuento-aplicado');
    
    listaHTML.innerHTML = '';
    
    // Cálculo especial: Si hay 2 productos exactos, el total es $400
    if (carrito.length === 2) {
        totalPagar = 400;
        ofertaTexto.style.display = 'block';
    } else {
        totalPagar = carrito.reduce((sum, prod) => sum + prod.precio, 0);
        ofertaTexto.style.display = 'none';
    }
    
    carrito.forEach((producto, index) => {
        const li = document.createElement('li');
        li.innerHTML = `${producto.nombre} - $${producto.precio} <button style="background:red; padding:2px 6px; font-size:10px;" onclick="eliminarDelCarrito(${index})">X</button>`;
        listaHTML.appendChild(li);
    });
    
    totalHTML.textContent = totalPagar.toFixed(2);
}

function eliminarDelCarrito(index) {
    carrito.splice(index, 1);
    actualizarInterfaz();
}

function enviarPedidoWhatsApp() {
    if (carrito.length === 0) {
        alert("Por favor, agrega al menos un producto al carrito.");
        return;
    }

    const fecha = document.getElementById('fecha').value;
    const ubicacion = document.getElementById('ubicacion').value;

    if (!fecha || !ubicacion) {
        alert("Por favor, selecciona la fecha y escribe tu ubicación de entrega.");
        return;
    }

    let mensaje = "Hola, me gustaría realizar el siguiente pedido:\n\n";
    
    carrito.forEach((item, index) => {
        mensaje += `${index + 1}. ${item.nombre} - $${item.precio} MXN\n`;
    });

    mensaje += `\n💰 *Total a pagar:* $${totalPagar.toFixed(2)} MXN`;
    mensaje += `\n📅 *Fecha de entrega:* ${fecha}`;
    mensaje += `\n📍 *Ubicación:* ${ubicacion}`;

    const urlWhatsApp = `https://wa.me/${miTelefono}?text=${encodeURIComponent(mensaje)}`;
    window.open(urlWhatsApp, '_blank');
}

function preguntarOtrosProductos() {
    const mensaje = "Hola! Quisiera saber qué otros artículos tienen disponibles en la tienda.";
    const urlWhatsApp = `https://wa.me/${miTelefono}?text=${encodeURIComponent(mensaje)}`;
    window.open(urlWhatsApp, '_blank');
}

function guardarResena() {
    const atencion = document.getElementById('calif-atencion').value;
    const pagina = document.getElementById('calif-pagina').value;
    const comentario = document.getElementById('texto-resena').value;
    const contenedor = document.getElementById('lista-resenas');

    if (!comentario.trim()) {
        alert("Escribe un comentario para publicar tu reseña.");
        return;
    }

    const div = document.createElement('div');
    div.style.background = "#f8fafc";
    div.style.padding = "10px";
    div.style.borderRadius = "5px";
    div.style.borderLeft = "4px solid #2563eb";
    div.style.marginBottom = "8px";

    div.innerHTML = `
        <strong>Atención:</strong> ${atencion}<br>
        <strong>Página Web:</strong> ${pagina}<br>
        <p style="margin: 5px 0 0 0;">"${comentario}"</p>
    `;

    contenedor.appendChild(div);

    // Limpiar campo
    document.getElementById('texto-resena').value = "";
    alert("¡Gracias por tu reseña!");
}