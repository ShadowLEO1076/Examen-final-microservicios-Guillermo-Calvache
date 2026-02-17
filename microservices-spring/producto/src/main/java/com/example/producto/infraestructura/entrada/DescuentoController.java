package com.example.producto.infraestructura.entrada;

import com.example.producto.dominio.modelos.Descuento;
import com.example.producto.dominio.puertos.entrada.DescuentoUseCase;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/descuentos")
public class DescuentoController {

    private final DescuentoUseCase descuentoUseCase;

    public DescuentoController(DescuentoUseCase descuentoUseCase) {
        this.descuentoUseCase = descuentoUseCase;
    }
    @PostMapping
    public ResponseEntity<Descuento> crear(@RequestBody Descuento descuento) {
        return ResponseEntity.ok(descuentoUseCase.crearDescuento(descuento));
    }
    @GetMapping
    public ResponseEntity<List<Descuento>> listarTodos() {
        return ResponseEntity.ok(descuentoUseCase.listarTodosDescuentos());
    }
    @GetMapping("/producto/{productoId}")
    public ResponseEntity<List<Descuento>> obtenerPorProducto(@PathVariable Long productoId) {
        return ResponseEntity.ok(descuentoUseCase.obtenerDescuentosPorProducto(productoId));
    }
}
