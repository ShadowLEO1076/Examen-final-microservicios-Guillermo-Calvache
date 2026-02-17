package com.example.producto.infraestructura.salida.mapeador;

import com.example.producto.dominio.modelos.Producto;
import com.example.producto.infraestructura.salida.entidad.ProductoEntity;

import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface ProductoPersistenceMapper {
    // Si los nombres de campos son idénticos, MapStruct lo hace solo
    ProductoEntity toEntity(Producto domain);
    Producto toDomain(ProductoEntity entity);
}