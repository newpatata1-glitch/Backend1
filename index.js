import express from 'express';
import * as productosController from './productos/productos_controller.js';

const app = express();
app.use(express.json()); // Permite leer JSON del cuerpo de las peticiones

// Rutas para /productos
app.route('/productos')
  // Método GET: obtener lista de productos
  .get(async (req, res) => {
    try {
      const listaProductos = await productosController.obtenerListaProductos();
      res.json(listaProductos);
    } catch (err) {
      console.error('Error al obtener productos:', err.message);
      res.status(500).send('Error al obtener la lista de productos');
    }
  })
  // Método POST: crear un nuevo producto
  .post(async (req, res) => {
    try {
      const nuevoProducto = await productosController.crearProducto(req.body);
      res.status(201).json(nuevoProducto);
    } catch (err) {
      console.error('Error al crear producto:', err.message);
      res.status(500).send('Error al crear el producto');
    }
  });

// Ruta raíz
app.get('/', (req, res) => {
  res.send('Backend de productos activo');
});

// Iniciar servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor activado en http://localhost:${PORT}`);
});
