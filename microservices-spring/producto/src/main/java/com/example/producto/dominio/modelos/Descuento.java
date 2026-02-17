package com.example.producto.dominio.modelos;

public class Descuento {
    
    private Long id;
    private Double porcentaje;
    private Boolean estado; // true para Activo, false para Inactivo
    private String observacion;
    private Long productoId; // Relación lógica con el producto

    // --- CONSTRUCTORES ---
    public Descuento() {
    }

    public Descuento(Long id, Double porcentaje, Boolean estado, String observacion, Long productoId) {
        this.id = id;
        this.porcentaje = porcentaje;
        this.estado = estado;
        this.observacion = observacion;
        this.productoId = productoId;
    }

    // --- MÉTODOS DE NEGOCIO (Los que tú creaste) ---
    
    // validación para el rango de porcentaje de descuentos 
    public boolean esValido() {
        return porcentaje != null && porcentaje >= 0 && porcentaje <= 100;
    }

    // el estado al crearse es activo por defecto 
    public void activar() {
        this.estado = true;
    }

    public void desactivar() {
        this.estado = false;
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