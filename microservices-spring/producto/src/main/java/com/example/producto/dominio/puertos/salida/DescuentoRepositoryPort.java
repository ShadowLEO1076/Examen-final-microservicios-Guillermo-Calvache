package com.example.producto.dominio.puertos.salida;

import java.util.List;
import java.util.Optional;

import com.example.producto.dominio.modelos.Descuento;

public interface DescuentoRepositoryPort {
    Descuento guardar(Descuento descuento);
    Optional<Descuento> buscarPorId(Long id);
    List<Descuento> buscarPorProductoId(Long productoId);
    List<Descuento> listarTodos();
}