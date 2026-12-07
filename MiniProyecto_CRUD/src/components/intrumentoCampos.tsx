import { useEffect, useState } from "react"
import type { instrumento } from "./modelo"

export interface camposProps {
  instrumento: instrumento | null
  editando: boolean
  ultimoId: number
  onGuardar: (instrumento: instrumento, editando: boolean) => void
}

export function Campos({ instrumento, editando, ultimoId, onGuardar }: camposProps) {
  const [editado, setEditado] = useState<instrumento | null>(null)
  const [id, setId] = useState<number>(1)
  const [nombre, setNombre] = useState<string>("")
  const [precio, setPrecio] = useState<string>("")
  const [familia, setFamilia] = useState<string>("")
  const [disponible, setDisponible] = useState<boolean>(true)
  const [descripcion, setDescripcion] = useState<string>("")
  const [estado, setEstado] = useState<string>("Nuevo")
  const [tipoVenta, setTipoVenta] = useState<string>("Unidad")
  const [validarNom, setValNom] = useState<boolean>(false)
  const [validarPrec, setValPrec] = useState<boolean>(false)
  const [validarFam, setValFam] = useState<boolean>(false)

  function vaciarDatos() {
    setNombre("")
    setPrecio("")
    setFamilia("")
    setDisponible(true)
    setDescripcion("")
    setEstado("Nuevo")
    setTipoVenta("Unidad")
    setValNom(false)
    setValPrec(false)
    setValFam(false)
    setEditado(null)
  }

  useEffect(() => {
    setId(instrumento?.id ?? ultimoId)
    setNombre(instrumento?.nombre ?? "")
    setPrecio(instrumento ? instrumento.precio.toString() : "")
    setFamilia(instrumento?.familia ?? "")
    setDisponible(instrumento?.disponible ?? true)
    setDescripcion(instrumento?.descripcion ?? "")
    setEstado(instrumento?.estado ?? "Nuevo")
    setTipoVenta(instrumento?.tipoVenta ?? "Unidad")
    setEditado(null)
  }, [instrumento, ultimoId])

  useEffect(() => {
    const precioNumero = Number(precio)

    if (
      nombre.trim() &&
      familia.trim() &&
      precio.trim() &&
      Number.isFinite(precioNumero) &&
      precioNumero >= 0
    ) {
      setEditado({
        id,
        nombre: nombre.trim(),
        precio: precioNumero,
        familia: familia.trim(),
        disponible,
        descripcion: descripcion.trim(),
        estado,
        tipoVenta,
      })
    } else {
      setEditado(null)
    }
  }, [id, nombre, precio, familia, disponible, descripcion, estado, tipoVenta])

  return (
    <div>
      <div>
        <input
          value={nombre}
          onChange={(event) => setNombre(event.target.value)}
          onBlur={() => setValNom(true)}
          placeholder="Nombre"
        />
        {validarNom && nombre.length === 0 && <b>Campo incorrecto</b>}
      </div>

      <div>
        <input
          type="number"
          min="0"
          step="0.01"
          value={precio}
          onChange={(event) => setPrecio(event.target.value)}
          onBlur={() => setValPrec(true)}
          placeholder="Precio"
        />
        {validarPrec &&
          (!precio.trim() || !Number.isFinite(Number(precio)) || Number(precio) < 0) && (
            <b>Campo incorrecto</b>
          )}
      </div>

      <div>
        <input
          value={familia}
          onChange={(event) => setFamilia(event.target.value)}
          onBlur={() => setValFam(true)}
          placeholder="Familia"
        />
        {validarFam && familia.length === 0 && <b>Campo incorrecto</b>}
      </div>

      <textarea
        value={descripcion}
        onChange={(event) => setDescripcion(event.target.value)}
        placeholder="Descripción"
      />

      <label>
        Disponible
        <input
          type="checkbox"
          checked={disponible}
          onChange={(event) => setDisponible(event.target.checked)}
        />
      </label>

      <select value={estado} onChange={(event) => setEstado(event.target.value)}>
        <option value="Nuevo">Nuevo</option>
        <option value="Usado">Usado</option>
        <option value="Reacondicionado">Reacondicionado</option>
      </select>

      <label>
        <input
          type="radio"
          name="tipoVenta"
          value="Unidad"
          checked={tipoVenta === "Unidad"}
          onChange={(event) => setTipoVenta(event.target.value)}
        />
        Unidad
      </label>

      <label>
        <input
          type="radio"
          name="tipoVenta"
          value="Lote"
          checked={tipoVenta === "Lote"}
          onChange={(event) => setTipoVenta(event.target.value)}
        />
        Lote
      </label>

      <button
        onClick={() => {
          if (editado !== null) {
            onGuardar(editado, editando)
            vaciarDatos()
          }
        }}
      >
        {instrumento ? "Editar" : "Guardar"}
      </button>
    </div>
  )
}
