package com.example.producto.dominio.modelos;

import java.util.List;
import com.example.producto.*; // Asegúrate de que Descuento esté importado correctamente

public class Producto {
    
    private Long id;
    private String nombre;
    private Double precio;
    private Boolean iva;
    private Long idcategoria;
    private List<Descuento> descuentos;

    // Constructores obligatorios para Jackson y tu lógica
    public Producto() {
    }

    public Producto(Long id, String nombre, Double precio, Boolean iva, Long idcategoria, List<Descuento> descuentos) {
        this.id = id;
        this.nombre = nombre;
        this.precio = precio;
        this.iva = iva;
        this.idcategoria = idcategoria;
        this.descuentos = descuentos;
    }

    // --- GETTERS Y SETTERS TRADICIONALES ---

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public Double getPrecio() {
        return precio;
    }

    public void setPrecio(Double precio) {
        this.precio = precio;
    }

    public Boolean getIva() {
        return iva;
    }

    public void setIva(Boolean iva) {
        this.iva = iva;
    }

    public Long getIdcategoria() {
        return idcategoria;
    }

    public void setIdcategoria(Long idcategoria) {
        this.idcategoria = idcategoria;
    }

    public List<Descuento> getDescuentos() {
        return descuentos;
    }

    public void setDescuentos(List<Descuento> descuentos) {
        this.descuentos = descuentos;
    }
}