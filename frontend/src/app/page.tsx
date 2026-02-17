"use client";

import { useState } from "react";
import ProductoPanel from "@/components/ProductoPanel";
import DescuentoPanel from "@/components/DescuentoPanel";
import { probarVault } from "@/services/vaultService";

export default function Home() {
  const [selectedProductoId, setSelectedProductoId] = useState<number | null>(null);
  const [vaultMessage, setVaultMessage] = useState<string | null>(null);
  const [loadingVault, setLoadingVault] = useState(false);

  const handleProbarVault = async () => {
    setLoadingVault(true);
    setVaultMessage(null);
    try {
      const msg = await probarVault();
      setVaultMessage(msg);
    } catch (error) {
      console.error(error);
      setVaultMessage("Error al conectar con Vault");
    } finally {
      setLoadingVault(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-100 text-slate-800">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#0a1a2f] border-b border-[#1e2b3a]">
        <div className="max-w-[1600px] mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#255492] flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125v-3.75" />
              </svg>
            </div>
            <div>
              <h1 className="text-lg font-bold text-white">
                Examen final de Microservicios Guillermo Calvache
              </h1>
              <p className="text-[11px] text-slate-400 font-medium tracking-wide">
                PRODUCTOS & DESCUENTOS
              </p>
            </div>
          </div>

          {/* Status indicators */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-[#1e3a5f] border border-[#2d4a6f]">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span className="text-xs text-slate-300">
                Puerto <span className="text-white font-mono">8083</span>
              </span>
            </div>
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-[#1e3a5f] border border-[#2d4a6f]">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span className="text-xs text-slate-300">
                Gateway <span className="text-white font-mono">8080</span>
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main content — split panels */}
      <div className="max-w-[1600px] mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {/* LEFT: Productos */}
          <div className="bg-white border border-slate-200 p-6 min-h-[600px] shadow-md">
            <ProductoPanel
              selectedProductoId={selectedProductoId}
              onSelectProducto={setSelectedProductoId}
            />
          </div>

          {/* RIGHT: Descuentos */}
          <div className="bg-white border border-slate-200 p-6 min-h-[600px] shadow-md">
            <DescuentoPanel selectedProductoId={selectedProductoId} />
          </div>
        </div>

        {/* Espacio para probar Vault */}
        <div className="mt-8 pt-6 border-t border-slate-200">
          <div className="flex flex-col items-center gap-4">
            <button
              onClick={handleProbarVault}
              disabled={loadingVault}
              className="px-4 py-2 bg-slate-800 text-white text-xs font-bold hover:bg-slate-700 transition-colors disabled:opacity-50"
            >
              {loadingVault ? "Consultando..." : "Probar Vault (/prueba-vault)"}
            </button>

            {vaultMessage && (
              <div className="max-w-xl p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-[13px] font-medium text-center animate-in fade-in duration-500">
                {vaultMessage}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-8 text-center">
          <p className="text-xs text-slate-500">
            © 2026 Examen final de Microservicios - Guillermo Calvache
          </p>
        </footer>
      </div>
    </main>
  );
}