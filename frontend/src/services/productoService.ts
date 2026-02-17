export interface Producto {
    id?: number;
    nombre: string;
    precio: number;
    iva: boolean;
    idcategoria: number;
    descuentos?: Descuento[];
}

export interface Descuento {
    id?: number;
    porcentaje: number;
    estado?: boolean;
    observacion: string;
    productoId: number;
}

const BASE_URL = "/api/productos";

export async function crearProducto(producto: Omit<Producto, "id" | "descuentos">): Promise<Producto> {
    const res = await fetch(BASE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(producto),
    });
    if (!res.ok) throw new Error("Error al crear producto");
    return res.json();
}

export async function listarProductos(): Promise<Producto[]> {
    const res = await fetch(BASE_URL);
    if (!res.ok) throw new Error("Error al listar productos");
    return res.json();
}

export async function obtenerProductoPorId(id: number): Promise<Producto> {
    const res = await fetch(`${BASE_URL}/${id}`);
    if (!res.ok) throw new Error("Error al obtener producto");
    return res.json();
}
