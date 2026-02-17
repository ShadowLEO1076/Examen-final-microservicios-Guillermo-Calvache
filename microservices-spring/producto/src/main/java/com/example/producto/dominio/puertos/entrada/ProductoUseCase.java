package com.example.producto.dominio.puertos.entrada;

import java.util.List;

import com.example.producto.dominio.modelos.Producto;

public interface ProductoUseCase {
    Producto crearProducto(Producto producto);
    List<Producto> listarProductos();
    Producto obtenerProductoPorId(Long id);
}