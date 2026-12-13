import type { instrumento } from "./modelo"

interface FormaProps {
  instrumentos: instrumento[]
  onEditar: (editado: instrumento) => void
  onEliminar: (id: number) => void
}

const fondosFamilia: Record<string, string> = {
  Viento: "bg-[#1e3a8a]",
  Cuerda: "bg-[#78350f]",
  Percusión: "bg-[#581c87]",
  Teclado: "bg-[#14532d]",
}

export function Forma({ instrumentos, onEditar, onEliminar }: FormaProps) {
  return (
    <div className="grid grid-cols-2 gap-4">
      {instrumentos.map((instrumento) => (
        <article
          key={instrumento.id}
          className={`flex flex-col rounded-xl p-5 text-white ${fondosFamilia[instrumento.familia] ?? "bg-[#374151]"}`}
        >
          <h2 className="text-lg font-bold">{instrumento.nombre}</h2>
          <p className="text-base font-bold text-[#93c5fd]">{instrumento.precio}</p>

          <div className="mt-2 space-y-1 text-sm">
            <p>
              <strong>Id:</strong> {instrumento.id}
            </p>
            <p>
              <strong>Familia:</strong> {instrumento.familia}
            </p>
            <p>
              <strong>Disponible:</strong> {instrumento.disponible ? "Sí" : "No"}
            </p>
            <p>
              <strong>Descripción:</strong> {instrumento.descripcion}
            </p>
            <p>
              <strong>Estado:</strong> {instrumento.estado}
            </p>
            <p>
              <strong>Tipo de venta:</strong> {instrumento.tipoVenta}
            </p>
          </div>

          <div className="mt-auto flex gap-2 pt-4">
            <button
              className="flex-1 rounded-md bg-[#2563eb] py-2 text-white"
              onClick={() => onEditar(instrumento)}
            >
              Editar
            </button>
            <button
              className="flex-1 rounded-md bg-[#dc2626] py-2 text-white"
              onClick={() => onEliminar(instrumento.id)}
            >
              Eliminar
            </button>
          </div>
        </article>
      ))}
    </div>
  )
}
