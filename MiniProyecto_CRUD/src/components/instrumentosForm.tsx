import type { instrumento } from "./modelo";

interface FormaProprs {
    instrumentos: instrumento[]
    onEditar: (editado: instrumento) => void
    onEliminar: (id: number) => void
}

export function Forma({ instrumentos, onEditar, onEliminar }: FormaProprs) {
    return (
        <div>
            {instrumentos.map(instrumento =>
                // Cada instrumento se presenta como una tarjeta semántica, sin estilos CSS.
                <article key={instrumento.id}>
                    <h2>{instrumento.nombre}</h2>
                    <p><strong>Id:</strong> {instrumento.id}</p>
                    <p><strong>Precio:</strong> {instrumento.precio}</p>
                    <p><strong>Familia:</strong> {instrumento.familia}</p>
                    <p><strong>Disponible:</strong> {instrumento.disponible ? "Sí" : "No"}</p>
                    <p><strong>Descripción:</strong> {instrumento.descripcion}</p>
                    <p><strong>Estado:</strong> {instrumento.estado}</p>
                    <p><strong>Tipo de venta:</strong> {instrumento.tipoVenta}</p>
                    <button onClick={() => onEditar(instrumento)}>Editar</button>
                    <button onClick={() => onEliminar(instrumento.id)}>Eliminar</button>
                </article>
            )}
        </div>
    )
}
1