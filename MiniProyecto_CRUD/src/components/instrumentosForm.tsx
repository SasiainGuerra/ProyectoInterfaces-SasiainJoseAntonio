import type { instrumento } from "./modelo"

interface FormaProps {
  instrumentos: instrumento[]
  modeTabla: boolean
  onEditar: (editado: instrumento) => void
  onEliminar: (id: number) => void
  bloqueado: boolean
}

export function Forma({ instrumentos, modeTabla, onEditar, onEliminar, bloqueado }: FormaProps) {

  function instrumetoCards(){
    return(
      <div>
        {instrumentos.map((instrumento) => (
          <article key={instrumento.id}>
            <h2>{instrumento.nombre}</h2>
            <p>
              <strong>Id:</strong> {instrumento.id}
            </p>
            <p>
              <strong>Precio:</strong> {instrumento.precio}
            </p>
            <p>
              <strong>Familia:</strong> {instrumento.familia}
            </p>
            <p>
              <strong>Disponible:</strong> {instrumento.disponible ? "Si­" : "No"}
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
            <button onClick={() => onEditar(instrumento)} disabled={bloqueado}>Editar</button>
            <button onClick={() => onEliminar(instrumento.id)} disabled={bloqueado}>Eliminar</button>
          </article>
        ))}
      </div>
    )
  }
  function instrumentoTabla(){
    return(
      <table>
        <thead>
          <tr>
            <th>Id</th>
            <th>Nombre</th>
            <th>Precio</th>
            <th>Familia</th>
            <th>Disponible</th>
            <th>Descripción</th>
            <th>Estado</th>
            <th>Tipo de venta</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {instrumentos.map((instrumento) => (
            <tr key={instrumento.id}>
              <td>{instrumento.id}</td>
              <td>{instrumento.nombre}</td>
              <td>{instrumento.precio}</td>
              <td>{instrumento.familia}</td>
              <td>{instrumento.disponible ? "Sí" : "No"}</td>
              <td>{instrumento.descripcion}</td>
              <td>{instrumento.estado}</td>
              <td>{instrumento.tipoVenta}</td>
              <td>
                <button onClick={() => onEditar(instrumento)} disabled={bloqueado}>
                  Editar
                </button>
                <button onClick={() => onEliminar(instrumento.id)} disabled={bloqueado}>
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    )
  }
  return modeTabla? instrumentoTabla():instrumetoCards()
}
