"use client";

import { useState, useEffect, useCallback } from "react";
import type { Producto } from "@/services/productoService";
import { listarProductos, obtenerProductoPorId } from "@/services/productoService";
import ProductoForm from "./ProductoForm";
import ProductoCard from "./ProductoCard";

interface Props {
  selectedProductoId: number | null;
  onSelectProducto: (id: number | null) => void;
}

export default function ProductoPanel({ selectedProductoId, onSelectProducto }: Props) {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [detalleProducto, setDetalleProducto] = useState<Producto | null>(null);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");

  const fetchProductos = useCallback(async () => {
    try {
      setLoading(true);
      const data = await listarProductos();
      setProductos(data);
      setError("");
    } catch {
      setError("Error de conexión con el servidor");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchProductos(); }, [fetchProductos]);

  useEffect(() => {
    if (selectedProductoId) {
      obtenerProductoPorId(selectedProductoId)
        .then(setDetalleProducto)
        .catch(() => setDetalleProducto(null));
    } else {
      setDetalleProducto(null);
    }
  }, [selectedProductoId]);

  const handleSelect = (id: number) => {
    onSelectProducto(selectedProductoId === id ? null : id);
  };

  return (
    <div className="flex flex-col h-full bg-transparent">
      {/* Header Estilizado */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
            
            Inventario
          </h2>
          <p className="text-sm text-slate-500 font-medium mt-1">
            {productos.length} items totales
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={fetchProductos}
            className="p-3 bg-white border border-slate-200 rounded-2xl hover:bg-slate-50 transition-all text-slate-400 hover:text-blue-600 shadow-sm"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>
          <button
            onClick={() => setShowForm(!showForm)}
            className={`px-5 py-3 rounded-2xl font-bold text-sm transition-all duration-300 shadow-lg ${
              showForm
                ? "bg-slate-800 text-white"
                : "bg-blue-600 text-white shadow-blue-100 hover:bg-blue-700"
            }`}
          >
            {showForm ? "✕" : "+ Nuevo"}
          </button>
        </div>
      </div>

      {/* Formulario Desplegable */}
      {showForm && (
        <div className="mb-8 p-6 bg-white border border-blue-100 rounded-3xl shadow-xl shadow-blue-500/5 animate-in slide-in-from-top-4 duration-300">
          <h3 className="text-xs font-black text-blue-600 uppercase tracking-[0.2em] mb-6">Nuevo Registro</h3>
          <ProductoForm onCreated={() => { fetchProductos(); setShowForm(false); }} />
        </div>
      )}

      {/* Detalle Rápido (Quick View) */}
{detalleProducto && !showForm && (
  <div className="mb-6 p-4 bg-white border border-slate-200 rounded-2xl shadow-sm animate-in fade-in slide-in-from-right-4 duration-300">
    <div className="flex items-center justify-between mb-3">
      <div className="flex items-center gap-2">
        <span className="flex h-2 w-2 rounded-full bg-blue-600 animate-pulse"></span>
        <span className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-400">
          Detalles del Producto
        </span>
      </div>
      <button 
        onClick={() => onSelectProducto(null)} 
        className="text-slate-300 hover:text-slate-600 transition-colors p-1"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>

    <div className="flex items-end justify-between gap-4">
      <div className="min-w-0">
        <h3 className="text-base font-bold text-slate-900 truncate leading-tight">
          {detalleProducto.nombre}
        </h3>
        <p className="text-[11px] text-slate-500 font-medium mt-0.5">
          ID: <span className="font-mono text-slate-400">#{detalleProducto.id}</span> • Categoría {detalleProducto.idcategoria}
        </p>
      </div>
      
      <div className="text-right shrink-0">
        <p className="text-[10px] text-slate-400 font-black uppercase tracking-tighter leading-none mb-1">
          Precio Unitario
        </p>
        <p className="text-2xl font-black text-blue-600 leading-none tracking-tighter">
          <span className="text-sm font-bold mr-0.5">$</span>
          {detalleProducto.precio?.toFixed(2)}
        </p>
      </div>
    </div>

    {/* Badge de IVA opcional dentro del detalle */}
    {detalleProducto.iva && (
      <div className="mt-3 pt-3 border-t border-slate-50">
        <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-600 text-[10px] font-bold border border-emerald-100">
          ✓ Precio incluye IVA
        </span>
      </div>
    )}
  </div>
)}

      {/* Lista de Productos */}
      <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="w-8 h-8 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Sincronizando...</span>
          </div>
        ) : productos.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 bg-slate-50 rounded-3xl border border-dashed border-slate-200">
            <span className="text-4xl mb-4 opacity-20"></span>
            <p className="text-slate-400 font-bold text-sm">No hay registros</p>
          </div>
        ) : (
          <div className="grid gap-3">
            {productos.map((p) => (
              <ProductoCard
                key={p.id}
                producto={p}
                isSelected={selectedProductoId === p.id}
                onClick={() => handleSelect(p.id!)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}