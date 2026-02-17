package com.example.producto.aplicacion;

import com.example.producto.dominio.modelos.Descuento;
import com.example.producto.dominio.puertos.entrada.DescuentoUseCase;
import com.example.producto.dominio.puertos.salida.DescuentoRepositoryPort;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DescuentoService implements DescuentoUseCase {
    private final DescuentoRepositoryPort descuentoRepositoryPort;
    public DescuentoService(DescuentoRepositoryPort descuentoRepositoryPort) {
        this.descuentoRepositoryPort = descuentoRepositoryPort;
    }
    @Override
    public Descuento crearDescuento(Descuento descuento) {
        if (!descuento.esValido()) {
            throw new IllegalArgumentException("El porcentaje de descuento debe estar entre 0 y 100.");
        }

        descuento.activar();
        return descuentoRepositoryPort.guardar(descuento);
    }
    @Override
    public List<Descuento> obtenerDescuentosPorProducto(Long productoId) {
        return descuentoRepositoryPort.buscarPorProductoId(productoId);
    }

    @Override
    public List<Descuento> listarTodosDescuentos() {
        return descuentoRepositoryPort.listarTodos();
    }
}