package com.example.producto.aplicacion;

import com.example.producto.dominio.modelos.Producto;
import com.example.producto.dominio.puertos.entrada.*;
import com.example.producto.dominio.puertos.salida.*;


import org.springframework.stereotype.Service;

import java.util.List;
@Service
public class ProductoService implements ProductoUseCase {

    private final ProductoRepositoryPort productoRepositoryPort;

    public ProductoService(ProductoRepositoryPort productoRepositoryPort) {
        this.productoRepositoryPort = productoRepositoryPort;
    }

    @Override
    public Producto crearProducto(Producto producto) {
        return productoRepositoryPort.save(producto);
    }

    @Override
    public List<Producto> listarProductos() {
        return productoRepositoryPort.findAll();
    }

    @Override
    public Producto obtenerProductoPorId(Long id) {
        return productoRepositoryPort.findById(id)
                .orElseThrow(() -> new RuntimeException("Producto no encontrado"));
    }
}