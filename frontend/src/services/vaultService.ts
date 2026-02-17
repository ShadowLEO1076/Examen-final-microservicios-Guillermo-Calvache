const BASE_URL = "/api/prueba-vault";

export async function probarVault(): Promise<string> {
    const res = await fetch(BASE_URL);
    if (!res.ok) {
        throw new Error("Error al consultar Vault");
    }
    return res.text();
}
