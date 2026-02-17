"use client";

import { useState } from "react";
import type { Producto } from "@/services/productoService";
import { crearProducto } from "@/services/productoService";

interface Props {
  onCreated: () => void;
}

export default function ProductoForm({ onCreated }: Props) {
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [iva, setIva] = useState(false);
  const [idcategoria, setIdcategoria] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    if (!nombre.trim() || !precio || !idcategoria) {
      setError("Todos los campos son obligatorios");
      return;
    }

    setLoading(true);
    try {
      await crearProducto({
        nombre: nombre.trim(),
        precio: parseFloat(precio),
        iva,
        idcategoria: parseInt(idcategoria),
      });
      setSuccess(true);
      setNombre("");
      setPrecio("");
      setIva(false);
      setIdcategoria("");
      onCreated();
      setTimeout(() => setSuccess(false), 3000);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Error desconocido");
    } finally {
      setLoading(false);
    }
  };

  const inputStyles = "w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all duration-200";
  const labelStyles = "block text-sm font-bold text-slate-700 mb-2 ml-1";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Nombre */}
        <div className="sm:col-span-2">
          <label className={labelStyles}>Nombre del Producto</label>
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Ej: Laptop Dell XPS 15"
            className={inputStyles}
          />
        </div>

        {/* Precio */}
        <div>
          <label className={labelStyles}>Precio ($)</label>
          <div className="relative">
            <input
              type="number"
              step="0.01"
              value={precio}
              onChange={(e) => setPrecio(e.target.value)}
              placeholder="0.00"
              className={`${inputStyles} pl-8`}
            />
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">$</span>
          </div>
        </div>

        {/* Categoría */}
        <div>
          <label className={labelStyles}>ID Categoría</label>
          <input
            type="number"
            value={idcategoria}
            onChange={(e) => setIdcategoria(e.target.value)}
            placeholder="1"
            className={inputStyles}
          />
        </div>

        {/* IVA Toggle */}
        <div className="sm:col-span-2 flex items-center justify-between p-4 bg-slate-50 border border-slate-100 rounded-2xl">
          <div className="flex flex-col">
            <span className="text-sm font-bold text-slate-800">Impuesto sobre ventas (IVA)</span>
            <span className="text-xs text-slate-500 font-medium">Aplica el porcentaje de ley al precio base</span>
          </div>
          <button
            type="button"
            onClick={() => setIva(!iva)}
            className={`relative w-14 h-7 rounded-full transition-colors duration-300 focus:ring-4 focus:ring-blue-500/10 ${
              iva ? "bg-blue-600" : "bg-slate-300"
            }`}
          >
            <span
              className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full shadow-md transition-transform duration-300 ${
                iva ? "translate-x-7" : "translate-x-0"
              }`}
            />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="min-h-[40px]">
        {error && (
          <div className="p-3.5 bg-red-50 border border-red-100 rounded-2xl text-red-600 text-sm font-bold flex items-center gap-3 animate-in fade-in zoom-in-95">
            <span className="flex-shrink-0 w-5 h-5 bg-red-100 rounded-full flex items-center justify-center text-[10px]">⚠️</span>
            {error}
          </div>
        )}
        {success && (
          <div className="p-3.5 bg-emerald-50 border border-emerald-100 rounded-2xl text-emerald-600 text-sm font-bold flex items-center gap-3 animate-in fade-in zoom-in-95">
            <span className="flex-shrink-0 w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center text-[10px]">✅</span>
            ¡Producto creado correctamente!
          </div>
        )}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-2xl shadow-xl shadow-blue-500/20 transition-all active:scale-[0.98] disabled:opacity-50"
      >
        {loading ? (
          <span className="flex items-center justify-center gap-3">
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            Guardando...
          </span>
        ) : (
          "Crear Producto"
        )}
      </button>
    </form>
  );
}