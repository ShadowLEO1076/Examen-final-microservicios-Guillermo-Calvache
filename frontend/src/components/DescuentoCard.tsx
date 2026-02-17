"use client";

import type { Descuento } from "@/services/productoService";

interface Props {
  descuento: Descuento;
}

export default function DescuentoCard({ descuento }: Props) {
  return (
    <div className="px-5 py-4 bg-white border border-slate-100 rounded-2xl hover:border-blue-200 hover:shadow-md hover:shadow-blue-500/5 transition-all duration-300 group">
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0 flex-1">
          {/* Porcentaje y Estado */}
          <div className="flex items-center gap-3">
            <span className="text-2xl font-bold text-slate-900 tracking-tight">
              {descuento.porcentaje}%
            </span>
            <span
              className={`px-2 py-0.5 text-[11px] font-bold rounded-full border ${
                descuento.estado
                  ? "bg-emerald-50 text-emerald-600 border-emerald-100"
                  : "bg-slate-50 text-slate-500 border-slate-200"
              }`}
            >
              {descuento.estado ? "ACTIVO" : "INACTIVO"}
            </span>
          </div>

          {/* Observación */}
          {descuento.observacion && (
            <p className="mt-1 text-sm text-slate-500 font-medium truncate">
              {descuento.observacion}
            </p>
          )}
        </div>

        {/* Info Secundaria */}
        <div className="flex flex-col items-end gap-1.5 shrink-0">
          <span className="text-[11px] text-slate-400 font-semibold tracking-wider uppercase">
            ID: {descuento.id}
          </span>
          <span className="px-2.5 py-1 text-xs font-semibold bg-blue-50 text-blue-600 rounded-lg border border-blue-100">
            Producto {descuento.productoId}
          </span>
        </div>
      </div>
    </div>
  );
}