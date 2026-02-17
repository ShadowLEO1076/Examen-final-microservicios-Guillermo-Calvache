package com.example.producto.dominio.puertos.salida;

import java.util.List;
import java.util.Optional;

import com.example.producto.dominio.modelos.Producto;

public interface ProductoRepositoryPort {
    Producto save(Producto producto); // Usaremos 'save' en lugar de 'guardar'
    List<Producto> findAll();        // Usaremos 'findAll' en lugar de 'obtenerTodos'
    Optional<Producto> findById(Long id);
}