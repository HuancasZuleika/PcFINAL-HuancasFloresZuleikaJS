

// Función para calcular el pedido
function calcularPedido(cantidad, precio) {
  const subtotal = cantidad * precio;
  const igv = subtotal * 0.18;
  let total = subtotal + igv;
  let descuento = 0;

  if (total > 200) {
    descuento = total * 0.10;
    total = total - descuento;
  }

  return { subtotal, igv, descuento, total };
}

// Función principal
function registrarPedido() {
  try {
    const nombre = document.getElementById("nombre").value.trim();
    const producto = document.getElementById("producto").value.trim();
    const cantidad = parseFloat(document.getElementById("cantidad").value);
    const precio = parseFloat(document.getElementById("precio").value);

    // Validaciones
    if (!nombre || !producto || isNaN(cantidad) || isNaN(precio)) {
      throw new Error("Todos los campos deben estar llenos.");
    }
    if (cantidad <= 0 || precio <= 0) {
      throw new Error("Cantidad y precio deben ser mayores que cero.");
    }

    // Cálculos
    const { subtotal, igv, descuento, total } = calcularPedido(cantidad, precio);

    // Objeto del pedido
    const pedido = {
      cliente: nombre,
      producto: producto,
      cantidad: cantidad,
      precioUnitario: precio,
      subtotal: subtotal,
      igv: igv,
      descuento: descuento,
      total: total
    };

    // Mostrar en pantalla
    document.getElementById("resultado").innerHTML = `
      <h3>Resumen del Pedido</h3>
      <p><strong>Cliente:</strong> ${pedido.cliente}</p>
      <p><strong>Producto:</strong> ${pedido.producto}</p>
      <p><strong>Cantidad:</strong> ${pedido.cantidad}</p>
      <p><strong>Precio unitario:</strong> S/ ${pedido.precioUnitario.toFixed(2)}</p>
      <p><strong>Subtotal:</strong> S/ ${pedido.subtotal.toFixed(2)}</p>
      <p><strong>IGV (18%):</strong> S/ ${pedido.igv.toFixed(2)}</p>
      <p><strong>Descuento (10%):</strong> S/ ${pedido.descuento.toFixed(2)}</p>
      <p><strong>Total a pagar:</strong> S/ ${pedido.total.toFixed(2)}</p>
    `;

    // Mostrar en consola como JSON
    console.log("Pedido registrado:", JSON.stringify(pedido, null, 2));

  } catch (error) {
    document.getElementById("resultado").innerHTML =
      `<p style="color:red;"><strong>Error:</strong> ${error.message}</p>`;
    console.error("Error:", error.message);
  }
}

// Asociar el botón al evento
document.getElementById("btnRegistrar").addEventListener("click", registrarPedido);