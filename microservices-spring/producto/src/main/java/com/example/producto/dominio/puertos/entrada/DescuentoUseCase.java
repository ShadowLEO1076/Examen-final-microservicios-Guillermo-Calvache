package com.example.producto.dominio.puertos.entrada;

import java.util.List;

import com.example.producto.dominio.modelos.Descuento;

public interface DescuentoUseCase {
    Descuento crearDescuento(Descuento descuento);
    List<Descuento> obtenerDescuentosPorProducto(Long productoId);
    List<Descuento> listarTodosDescuentos();
}