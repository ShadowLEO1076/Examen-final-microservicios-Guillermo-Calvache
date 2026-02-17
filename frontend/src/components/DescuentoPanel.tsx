"use client";

import { useState, useEffect, useCallback } from "react";
import type { Producto, Descuento } from "@/services/productoService";
import { listarProductos } from "@/services/productoService";
import { obtenerDescuentosPorProducto } from "@/services/descuentoService";
import DescuentoForm from "./DescuentoForm";
import DescuentoCard from "./DescuentoCard";

interface Props {
  selectedProductoId: number | null;
}

export default function DescuentoPanel({ selectedProductoId }: Props) {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [descuentos, setDescuentos] = useState<Descuento[]>([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    listarProductos().then(setProductos).catch(() => { });
  }, []);

  const fetchDescuentos = useCallback(async () => {
    if (!selectedProductoId) {
      setDescuentos([]);
      return;
    }
    try {
      setLoading(true);
      const data = await obtenerDescuentosPorProducto(selectedProductoId);
      setDescuentos(data);
      setError("");
    } catch {
      setError("No se pudo obtener los descuentos");
    } finally {
      setLoading(false);
    }
  }, [selectedProductoId]);

  useEffect(() => {
    fetchDescuentos();
  }, [fetchDescuentos]);

  const selectedProducto = productos.find((p) => p.id === selectedProductoId);

  return (
    <div className="flex flex-col h-full bg-transparent">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-3">

            Descuentos
          </h2>
          <p className="text-sm text-slate-500 font-medium mt-1">
            {selectedProducto
              ? `Gestionando: ${selectedProducto.nombre}`
              : "Selecciona un producto para comenzar"}
          </p>
        </div>

        <div className="flex items-center gap-3">
          {selectedProductoId && (
            <button
              onClick={fetchDescuentos}
              className="p-3 bg-white border border-slate-200 rounded-2xl hover:bg-slate-50 transition-all text-slate-500 hover:text-blue-600 shadow-sm"
              title="Refrescar"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </button>
          )}
          <button
            onClick={() => setShowForm(!showForm)}
            className={`px-6 py-3 rounded-2xl font-bold text-sm transition-all duration-300 shadow-lg ${showForm
                ? "bg-slate-800 text-white shadow-slate-200"
                : "bg-blue-600 text-white shadow-blue-100 hover:bg-blue-700 hover:-translate-y-0.5"
              }`}
          >
            {showForm ? "✕ Cancelar" : "+ Nuevo Descuento"}
          </button>
        </div>
      </div>

      {/* Form Section */}
      {showForm && (
        <div className="mb-8 p-6 bg-white border border-blue-100 rounded-3xl shadow-xl shadow-blue-500/5 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="flex items-center gap-2 mb-6">
            <div className="h-1.5 w-1.5 rounded-full bg-blue-600"></div>
            <h3 className="text-xs font-bold text-blue-600 uppercase tracking-widest">
              Configuración de Descuento
            </h3>
          </div>
          <DescuentoForm
            productos={productos}
            selectedProductoId={selectedProductoId}
            onCreated={() => {
              fetchDescuentos();
              setShowForm(false);
              listarProductos().then(setProductos).catch(() => { });
            }}
          />
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
        {!selectedProductoId ? (
          <div className="flex flex-col items-center justify-center py-20 bg-slate-50/50 rounded-3xl border border-dashed border-slate-200">
            <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center shadow-sm mb-4">
              <span className="text-3xl opacity-20">🖱️</span>
            </div>
            <p className="text-slate-900 font-bold">Sin selección</p>
            <p className="text-slate-500 text-sm mt-1 max-w-[200px] text-center">
              Elige un producto a la izquierda para ver sus promociones.
            </p>
          </div>
        ) : loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="w-10 h-10 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
            <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">Sincronizando...</span>
          </div>
        ) : descuentos.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 bg-blue-50/30 rounded-3xl border border-blue-100/50">
            <span className="text-5xl mb-4"></span>
            <p className="text-slate-900 font-bold">Sin descuentos activos</p>
            <button
              onClick={() => setShowForm(true)}
              className="mt-4 text-blue-600 font-bold text-sm hover:underline decoration-2 underline-offset-4"
            >
              Crea el primer beneficio ahora →
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-4 px-2">
              <span className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">
                {descuentos.length} registros encontrados
              </span>
              <div className="h-px flex-1 bg-slate-100 ml-4"></div>
            </div>
            <div className="grid gap-3">
              {descuentos.map((d) => (
                <DescuentoCard key={d.id} descuento={d} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}