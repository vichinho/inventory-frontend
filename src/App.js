import React, { useState, useEffect } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';

const API_BASE = 'http://localhost:8081/api/inventario/productos';

function App() {
  const [productos, setProductos] = useState([]);
  const [nuevoProducto, setNuevoProducto] = useState({ nombre: '', stock: '', precio: '' });
  const [loading, setLoading] = useState(false);

  // Cargar productos
  useEffect(() => {
    cargarProductos();
  }, []);

  const cargarProductos = async () => {
    setLoading(true);
    try {
      const response = await axios.get(API_BASE);
      setProductos(response.data);
    } catch (error) {
      alert('Error cargando productos: ' + error.message);
    }
    setLoading(false);
  };

  const agregarProducto = async (e) => {
    e.preventDefault();
    try {
      await axios.post(API_BASE, nuevoProducto);
      setNuevoProducto({ nombre: '', stock: '', precio: '' });
      cargarProductos();  // Refresh lista
    } catch (error) {
      alert('Error agregando: ' + error.message);
    }
  };

  return (
    <div className="container mt-4">
      <h1 className="mb-4">Inventario ShopSmart <small className="text-muted">(Microservicio Spring Boot)</small></h1>
      
      {/* Formulario agregar */}
      <div className="card mb-4">
        <div className="card-header">Agregar Producto</div>
        <div className="card-body">
          <form onSubmit={agregarProducto}>
            <div className="row">
              <div className="col-md-4">
                <input className="form-control" placeholder="Nombre" value={nuevoProducto.nombre}
                  onChange={(e) => setNuevoProducto({...nuevoProducto, nombre: e.target.value})} />
              </div>
              <div className="col-md-3">
                <input className="form-control" type="number" placeholder="Stock" value={nuevoProducto.stock}
                  onChange={(e) => setNuevoProducto({...nuevoProducto, stock: parseInt(e.target.value)})} />
              </div>
              <div className="col-md-3">
                <input className="form-control" type="number" placeholder="Precio" value={nuevoProducto.precio}
                  onChange={(e) => setNuevoProducto({...nuevoProducto, precio: parseFloat(e.target.value)})} />
              </div>
              <div className="col-md-2">
                <button className="btn btn-primary w-100" type="submit">Agregar</button>
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* Lista productos */}
      <div className="card">
        <div className="card-header d-flex justify-content-between">
          Productos ({productos.length})
          <button className="btn btn-sm btn-outline-primary" onClick={cargarProductos} disabled={loading}>
            {loading ? 'Cargando...' : '🔄 Refresh'}
          </button>
        </div>
        <div className="card-body p-0">
          <table className="table table-hover mb-0">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Stock</th>
                <th>Precio</th>
                <th>Disponible</th>
              </tr>
            </thead>
            <tbody>
              {productos.map(producto => (
                <tr key={producto.id}>
                  <td>{producto.id}</td>
                  <td>{producto.nombre}</td>
                  <td>
                    <span className={producto.stock > 0 ? 'badge bg-success' : 'badge bg-danger'}>
                      {producto.stock}
                    </span>
                  </td>
                  <td>${producto.precio?.toLocaleString()}</td>
                  <td>
                    <span className={`badge ${producto.stock > 0 ? 'bg-success' : 'bg-warning'}`}>
                      {producto.stock > 0 ? 'Sí' : 'No'}
                    </span>
                  </td>
                </tr>
              ))}
              {productos.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center text-muted py-4">No hay productos. ¡Agrega el primero!</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default App;
