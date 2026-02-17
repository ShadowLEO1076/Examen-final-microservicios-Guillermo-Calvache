package com.example.producto.infraestructura.salida.adaptador;

import com.example.producto.dominio.modelos.Producto;
import com.example.producto.dominio.puertos.salida.ProductoRepositoryPort;
import com.example.producto.infraestructura.salida.mapeador.ProductoPersistenceMapper;
import com.example.producto.infraestructura.salida.repositorio.JpaProductoRepository;

import org.springframework.stereotype.Component;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;
@Component
public class ProductoPersistenceAdapter implements ProductoRepositoryPort {

    private final JpaProductoRepository repository;
    private final ProductoPersistenceMapper mapper;

    public ProductoPersistenceAdapter(JpaProductoRepository repository, ProductoPersistenceMapper mapper) {
        this.repository = repository;
        this.mapper = mapper;
    }

    @Override
    public Producto save(Producto producto) {
        return mapper.toDomain(repository.save(mapper.toEntity(producto)));
    }

    @Override
    public List<Producto> findAll() {
        return repository.findAll().stream()
                .map(mapper::toDomain)
                .collect(Collectors.toList());
    }

    @Override
    public Optional<Producto> findById(Long id) {
        return repository.findById(id).map(mapper::toDomain);
    }
}