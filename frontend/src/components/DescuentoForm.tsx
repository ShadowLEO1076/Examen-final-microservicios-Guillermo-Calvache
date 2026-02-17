"use client";

import { useState } from "react";
import type { Producto } from "@/services/productoService";
import { crearDescuento } from "@/services/descuentoService";

interface Props {
  productos: Producto[];
  selectedProductoId: number | null;
  onCreated: () => void;
}

export default function DescuentoForm({ productos, selectedProductoId, onCreated }: Props) {
  const [porcentaje, setPorcentaje] = useState("");
  const [observacion, setObservacion] = useState("");
  const [productoId, setProductoId] = useState<string>(
    selectedProductoId ? String(selectedProductoId) : ""
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const currentProductoId = selectedProductoId ? String(selectedProductoId) : productoId;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    const pId = parseInt(currentProductoId);
    const pct = parseFloat(porcentaje);

    if (!currentProductoId || isNaN(pId)) {
      setError("Seleccione un producto");
      return;
    }
    if (!porcentaje || isNaN(pct) || pct < 0 || pct > 100) {
      setError("El porcentaje debe estar entre 0 y 100");
      return;
    }

    setLoading(true);
    try {
      await crearDescuento({
        porcentaje: pct,
        observacion: observacion.trim(),
        productoId: pId,
      });
      setSuccess(true);
      setPorcentaje("");
      setObservacion("");
      if (!selectedProductoId) setProductoId("");
      onCreated();
      setTimeout(() => setSuccess(false), 3000);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Error desconocido");
    } finally {
      setLoading(false);
    }
  };

  const inputStyles = "w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all disabled:bg-slate-100 disabled:text-slate-500";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Producto Selector */}
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2 ml-1">
          Producto Asociado
        </label>
        <div className="relative">
          <select
            value={currentProductoId}
            onChange={(e) => setProductoId(e.target.value)}
            disabled={!!selectedProductoId}
            className={`${inputStyles} appearance-none cursor-pointer`}
          >
            <option value="">Seleccionar producto...</option>
            {productos.map((p) => (
              <option key={p.id} value={p.id}>
                {p.nombre} (ID: {p.id})
              </option>
            ))}
          </select>
          {!selectedProductoId && (
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
            </div>
          )}
        </div>
        {selectedProductoId && (
          <p className="mt-2 text-xs text-blue-600 font-medium flex items-center gap-1 ml-1">
            <span className="w-1 h-1 bg-blue-600 rounded-full animate-pulse" />
            Vinculado al producto seleccionado
          </p>
        )}
      </div>

      {/* Porcentaje */}
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2 ml-1">
          Porcentaje de Descuento
        </label>
        <div className="relative">
          <input
            type="number"
            step="0.1"
            value={porcentaje}
            onChange={(e) => setPorcentaje(e.target.value)}
            placeholder="0.0"
            className={`${inputStyles} pr-12`}
          />
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">
            %
          </span>
        </div>
      </div>

      {/* Observación */}
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2 ml-1">
          Observación
        </label>
        <textarea
          value={observacion}
          onChange={(e) => setObservacion(e.target.value)}
          placeholder="Ej: Oferta relámpago..."
          rows={3}
          className={`${inputStyles} resize-none`}
        />
      </div>

      {/* Feedback Visual */}
      <div className="min-h-[40px]">
        {error && (
          <div className="p-3 bg-red-50 border border-red-100 rounded-xl text-red-600 text-sm font-medium flex items-center gap-2">
            <span>⚠️</span> {error}
          </div>
        )}
        {success && (
          <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-xl text-emerald-600 text-sm font-medium flex items-center gap-2">
            <span>✅</span> ¡Descuento creado con éxito!
          </div>
        )}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl shadow-lg shadow-blue-500/20 transition-all active:scale-[0.98] disabled:opacity-50"
      >
        {loading ? "Procesando..." : "Confirmar Descuento"}
      </button>
    </form>
  );
}