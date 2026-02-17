package com.example.producto.infraestructura.salida.adaptador;

import com.example.producto.dominio.modelos.Descuento;
import com.example.producto.infraestructura.salida.mapeador.DescuentoPersistenceMapper;
import com.example.producto.infraestructura.salida.repositorio.JpaDescuentoRepository;
import com.example.producto.dominio.puertos.salida.DescuentoRepositoryPort;

import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Component
public class DescuentoPersistenceAdapter implements DescuentoRepositoryPort {

    private final JpaDescuentoRepository repository;
    private final DescuentoPersistenceMapper mapper;

    public DescuentoPersistenceAdapter(JpaDescuentoRepository repository, DescuentoPersistenceMapper mapper) {
        this.repository = repository;
        this.mapper = mapper;
    }

    @Override
    public Descuento guardar(Descuento descuento) {
        return mapper.toDomain(repository.save(mapper.toEntity(descuento)));
    }

    @Override
    public Optional<Descuento> buscarPorId(Long id) {
        return repository.findById(id).map(mapper::toDomain);
    }

    @Override
    public List<Descuento> buscarPorProductoId(Long productoId) {
        return repository.findByProductoId(productoId).stream()
                .map(mapper::toDomain)
                .collect(Collectors.toList());
    }

    @Override
    public List<Descuento> listarTodos() {
        return repository.findAll().stream()
                .map(mapper::toDomain)
                .collect(Collectors.toList());
    }
}