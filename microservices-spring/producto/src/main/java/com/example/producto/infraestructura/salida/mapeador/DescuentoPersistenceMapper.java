package com.example.producto.infraestructura.salida.mapeador;

import com.example.producto.dominio.modelos.Descuento;
import com.example.producto.infraestructura.salida.entidad.DescuentoEntity;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface DescuentoPersistenceMapper {
    DescuentoEntity toEntity(Descuento domain);
    Descuento toDomain(DescuentoEntity entity);
}