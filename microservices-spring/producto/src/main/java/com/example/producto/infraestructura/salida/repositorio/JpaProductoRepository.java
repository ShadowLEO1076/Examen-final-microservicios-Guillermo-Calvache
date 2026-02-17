package com.example.producto.infraestructura.salida.repositorio;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.producto.infraestructura.salida.entidad.ProductoEntity;

public interface JpaProductoRepository extends JpaRepository<ProductoEntity, Long> {
}