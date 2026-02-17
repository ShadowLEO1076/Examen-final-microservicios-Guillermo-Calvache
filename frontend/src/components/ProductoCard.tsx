"use client";

import type { Producto } from "@/services/productoService";

interface Props {
  producto: Producto;
  isSelected: boolean;
  onClick: () => void;
}

export default function ProductoCard({ producto, isSelected, onClick }: Props) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left px-4 py-3.5 rounded-2xl border transition-all duration-300 group ${
        isSelected
          ? "bg-blue-50/50 border-blue-500 shadow-sm shadow-blue-100 translate-x-1"
          : "bg-white border-slate-100 hover:border-slate-300 hover:bg-slate-50/50"
      }`}
    >
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0 flex-1">
          {/* Nombre del Producto */}
          <h4 className={`font-bold truncate text-sm tracking-tight ${
            isSelected ? 'text-blue-700' : 'text-slate-800'
          }`}>
            {producto.nombre}
          </h4>
          
          <div className="flex items-center gap-2 mt-1">
            {/* Precio */}
            <span className={`text-sm font-black ${
              isSelected ? 'text-blue-600' : 'text-slate-900'
            }`}>
              ${producto.precio?.toFixed(2)}
            </span>
            
            {/* Badge IVA */}
            {producto.iva && (
              <span className="px-1.5 py-0.5 text-[9px] font-bold bg-slate-100 text-slate-500 rounded-md border border-slate-200 uppercase tracking-tighter">
                IVA
              </span>
            )}
          </div>
        </div>

        {/* Info Lateral */}
        <div className="flex flex-col items-end gap-1.5 shrink-0">
          <span className="text-[10px] uppercase font-black text-slate-400 tracking-widest">
            C-{producto.idcategoria}
          </span>
          
          {producto.descuentos && producto.descuentos.length > 0 && (
            <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold border ${
              isSelected 
                ? 'bg-blue-600 text-white border-blue-600' 
                : 'bg-amber-50 text-amber-600 border-amber-100'
            }`}>
              <span className={`w-1 h-1 rounded-full ${isSelected ? 'bg-white' : 'bg-amber-500'}`}></span>
              {producto.descuentos.length} Desc.
            </span>
          )}
        </div>
      </div>
    </button>
  );
}