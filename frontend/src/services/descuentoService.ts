import type { Descuento } from "./productoService";

const BASE_URL = "/api/descuentos";

export async function crearDescuento(
    descuento: Omit<Descuento, "id" | "estado">
): Promise<Descuento> {
    const res = await fetch(BASE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(descuento),
    });
    if (!res.ok) {
        const text = await res.text();
        throw new Error(text || "Error al crear descuento");
    }
    return res.json();
}

export async function obtenerDescuentosPorProducto(
    productoId: number
): Promise<Descuento[]> {
    const res = await fetch(`${BASE_URL}/producto/${productoId}`);
    if (!res.ok) throw new Error("Error al obtener descuentos");
    return res.json();
}

export async function listarTodosDescuentos(): Promise<Descuento[]> {
    const res = await fetch(BASE_URL);
    if (!res.ok) throw new Error("Error al listar descuentos");
    return res.json();
}
