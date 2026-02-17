package com.example.producto.infraestructura.salida.repositorio;

import com.example.producto.infraestructura.salida.entidad.DescuentoEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface JpaDescuentoRepository extends JpaRepository<DescuentoEntity, Long> {
    List<DescuentoEntity> findByProductoId(Long productoId);
}