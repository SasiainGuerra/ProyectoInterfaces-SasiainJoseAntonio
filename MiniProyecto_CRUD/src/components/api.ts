import type { instrumento } from "./modelo"

// Todas las peticiones del CRUD se centralizan aquí.
const URL_API = "http://localhost:3000/instrumentos"

export async function obtenerInstrumentos(): Promise<instrumento[]> {
    const respuesta = await fetch(URL_API)
    if (!respuesta.ok) throw new Error(`Error de conexión: ${respuesta.status}`)
    return respuesta.json()
}

export async function guardarInstrumento(
    instrumento: instrumento,
    editando: boolean
): Promise<instrumento> {
    const respuesta = await fetch(
        editando ? `${URL_API}/${instrumento.id}` : URL_API,
        {
            method: editando ? "PUT" : "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(instrumento)
        }
    )
    if (!respuesta.ok) throw new Error("No se pudo guardar el instrumento")
    return respuesta.json()
}

export async function eliminarInstrumento(id: number): Promise<void> {
    const respuesta = await fetch(`${URL_API}/${id}`, { method: "DELETE" })
    if (!respuesta.ok) throw new Error("No se pudo eliminar el instrumento")
}
