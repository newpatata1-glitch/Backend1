// productos_controller.js
const productos = [
  { id: 'A001', titulo: 'Monitor 27', precio: 300 },
  { id: 'A002', titulo: 'CPU-Zi', precio: 100 },
  { id: 'A003', titulo: 'Micrófono', precio: 24 }
];

// Devuelve todos los productos
export function obtenerListaProductos() {
  return productos;
}

// Agrega un nuevo producto al array
export function crearProducto(nuevo) {
  productos.push(nuevo);
  return nuevo;
}
