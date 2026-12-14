import type { instrumento } from "./modelo"

interface FormaProps {
  instrumentos: instrumento[]
  modeTabla: boolean
  onEditar: (editado: instrumento) => void
  onEliminar: (id: number) => void
  bloqueado: boolean
}

const fondosFamilia: Record<string, string> = {
  Viento: "bg-[#1e3a8a]",
  Cuerda: "bg-[#78350f]",
  Percusión: "bg-[#581c87]",
  Teclado: "bg-[#14532d]",
}

const botonEditar = "flex-1 rounded-md bg-[#2563eb] py-2 text-white hover:bg-[#1d4ed8] disabled:cursor-not-allowed disabled:opacity-50"
const botonEliminar = "flex-1 rounded-md bg-[#dc2626] py-2 text-white hover:bg-[#b91c1c] disabled:cursor-not-allowed disabled:opacity-50"

export function Forma({ instrumentos, modeTabla, onEditar, onEliminar, bloqueado }: FormaProps) {
  function instrumentoCards() {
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
              <p><strong>Id:</strong> {instrumento.id}</p>
              <p><strong>Familia:</strong> {instrumento.familia}</p>
              <p><strong>Disponible:</strong> {instrumento.disponible ? "Sí" : "No"}</p>
              <p><strong>Descripción:</strong> {instrumento.descripcion}</p>
              <p><strong>Estado:</strong> {instrumento.estado}</p>
              <p><strong>Tipo de venta:</strong> {instrumento.tipoVenta}</p>
            </div>
            <div className="mt-auto flex gap-2 pt-4">
              <button className={botonEditar} onClick={() => onEditar(instrumento)} disabled={bloqueado}>
                Editar
              </button>
              <button className={botonEliminar} onClick={() => onEliminar(instrumento.id)} disabled={bloqueado}>
                Eliminar
              </button>
            </div>
          </article>
        ))}
      </div>
    )
  }

  function instrumentoTabla() {
    return (
      <div className="overflow-x-auto rounded-xl border border-[#4b5563]">
        <table className="w-full border-collapse text-left text-sm text-white">
          <thead className="bg-[#1f2937] text-[#d1d5db]">
            <tr>
              <th className="p-3">Id</th>
              <th className="p-3">Nombre</th>
              <th className="p-3">Precio</th>
              <th className="p-3">Familia</th>
              <th className="p-3">Disponible</th>
              <th className="p-3">Descripción</th>
              <th className="p-3">Estado</th>
              <th className="p-3">Tipo de venta</th>
              <th className="p-3">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {instrumentos.map((instrumento) => (
              <tr key={instrumento.id} className="border-t border-[#4b5563] bg-[#374151]">
                <td className="p-3">{instrumento.id}</td>
                <td className="p-3">{instrumento.nombre}</td>
                <td className="p-3">{instrumento.precio}</td>
                <td className="p-3">{instrumento.familia}</td>
                <td className="p-3">{instrumento.disponible ? "Sí" : "No"}</td>
                <td className="p-3">{instrumento.descripcion}</td>
                <td className="p-3">{instrumento.estado}</td>
                <td className="p-3">{instrumento.tipoVenta}</td>
                <td className="p-3">
                  <div className="flex gap-2">
                    <button className={botonEditar} onClick={() => onEditar(instrumento)} disabled={bloqueado}>Editar</button>
                    <button className={botonEliminar} onClick={() => onEliminar(instrumento.id)} disabled={bloqueado}>Eliminar</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }

  return modeTabla ? instrumentoTabla() : instrumentoCards()
}
