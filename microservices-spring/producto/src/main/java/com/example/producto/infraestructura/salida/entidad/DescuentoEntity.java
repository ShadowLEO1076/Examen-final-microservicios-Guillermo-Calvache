package com.example.producto.infraestructura.salida.entidad;

import jakarta.persistence.*;

@Entity
@Table(name = "descuentos")
public class DescuentoEntity {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private Double porcentaje;
    private Boolean estado;
    private String observacion;
    
    @Column(name = "producto_id")
    private Long productoId;

    // --- CONSTRUCTORES ---
    public DescuentoEntity() {
    }

    public DescuentoEntity(Long id, Double porcentaje, Boolean estado, String observacion, Long productoId) {
        this.id = id;
        this.porcentaje = porcentaje;
        this.estado = estado;
        this.observacion = observacion;
        this.productoId = productoId;
    }

    // --- GETTERS Y SETTERS TRADICIONALES ---

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Double getPorcentaje() {
        return porcentaje;
    }

    public void setPorcentaje(Double porcentaje) {
        this.porcentaje = porcentaje;
    }

    public Boolean getEstado() {
        return estado;
    }

    public void setEstado(Boolean estado) {
        this.estado = estado;
    }

    public String getObservacion() {
        return observacion;
    }

    public void setObservacion(String observacion) {
        this.observacion = observacion;
    }

    public Long getProductoId() {
        return productoId;
    }

    public void setProductoId(Long productoId) {
        this.productoId = productoId;
    }
}