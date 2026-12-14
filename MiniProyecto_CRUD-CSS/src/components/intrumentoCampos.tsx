import { useEffect, useState } from "react"
import type { instrumento } from "./modelo"

export interface camposProps {
  instrumento: instrumento | null
  editando: boolean
  ultimoId: number
  onGuardar: (instrumento: instrumento, editando: boolean) => Promise<void>
  onCancelar: () => void
  guardando: boolean
  activo: boolean
}

export function Campos({ instrumento, editando, ultimoId, onGuardar, onCancelar, guardando, activo }: camposProps) {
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

  if (!activo) return null

  return (
    <div className="w-full rounded-xl border border-[#374151] bg-[#1f2937] p-6 text-white">
      <h2 className="mb-4 text-xl font-bold">
        {editando ? "Editar instrumento" : "Nuevo instrumento"}
      </h2>
      <div className="space-y-4">
        <div>
          <label htmlFor="instrumento-nombre" className="mb-1.5 block text-sm text-white">Nombre</label>
          <input
            id="instrumento-nombre"
            className="w-full rounded-md border border-[#4b5563] bg-[#111827] px-3 py-2 text-white"
            value={nombre}
            onChange={(event) => setNombre(event.target.value)}
            onBlur={() => setValNom(true)}
            placeholder="Nombre"
          />
          {validarNom && nombre.length === 0 && (
            <b className="mt-1 block text-xs text-[#f87171]">Campo incorrecto</b>
          )}
        </div>

        <div>
          <label htmlFor="instrumento-precio" className="mb-1.5 block text-sm text-white">Precio</label>
          <input
            id="instrumento-precio"
            className="w-full rounded-md border border-[#4b5563] bg-[#111827] px-3 py-2 text-white"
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
              <b className="mt-1 block text-xs text-[#f87171]">Campo incorrecto</b>
            )}
        </div>

        <div>
          <label htmlFor="instrumento-familia" className="mb-1.5 block text-sm text-white">Familia</label>
          <input
            id="instrumento-familia"
            className="w-full rounded-md border border-[#4b5563] bg-[#111827] px-3 py-2 text-white"
            value={familia}
            onChange={(event) => setFamilia(event.target.value)}
            onBlur={() => setValFam(true)}
            placeholder="Familia"
          />
          {validarFam && familia.length === 0 && (
            <b className="mt-1 block text-xs text-[#f87171]">Campo incorrecto</b>
          )}
        </div>

        <div>
          <label htmlFor="instrumento-descripcion" className="mb-1.5 block text-sm text-white">Descripción</label>
          <textarea
            id="instrumento-descripcion"
            className="w-full rounded-md border border-[#4b5563] bg-[#111827] px-3 py-2 text-white"
            value={descripcion}
            onChange={(event) => setDescripcion(event.target.value)}
            placeholder="Descripción"
          />
        </div>

        <div>
          <label htmlFor="instrumento-estado" className="mb-1.5 block text-sm text-white">Estado</label>
          <select
            id="instrumento-estado"
            className="w-full rounded-md border border-[#4b5563] bg-[#111827] px-3 py-2 text-white"
            value={estado}
            onChange={(event) => setEstado(event.target.value)}
          >
            <option value="Nuevo">Nuevo</option>
            <option value="Usado">Usado</option>
            <option value="Reacondicionado">Reacondicionado</option>
          </select>
        </div>

        <label className="flex items-center gap-2 text-sm text-white">
          Disponible
          <input type="checkbox" checked={disponible} onChange={(event) => setDisponible(event.target.checked)} />
        </label>

        <div>
          <span className="mb-1.5 block text-sm text-white">Tipo de venta</span>
          <div className="flex gap-4 text-white">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="tipoVenta"
                value="Unidad"
                checked={tipoVenta === "Unidad"}
                onChange={(event) => setTipoVenta(event.target.value)}
              />
              Unidad
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="tipoVenta"
                value="Lote"
                checked={tipoVenta === "Lote"}
                onChange={(event) => setTipoVenta(event.target.value)}
              />
              Lote
            </label>
          </div>
        </div>

        <button
          className="w-full rounded-lg bg-[#2563eb] py-[10px] text-[15px] font-bold text-white hover:bg-[#1d4ed8] disabled:cursor-not-allowed disabled:opacity-50"
          disabled={guardando}
          onClick={async () => {
            if (editado !== null) {
              await onGuardar(editado, editando)
            }
          }}
        >
          {guardando ? "Guardando…" : instrumento ? "Editar" : "Guardar"}
        </button>
        <button
          className="w-full rounded-lg bg-[#374151] py-2 text-white hover:bg-[#4b5563] disabled:cursor-not-allowed disabled:opacity-50"
          onClick={onCancelar}
          disabled={guardando}
        >
          Cancelar
        </button>
      </div>
    </div>
  )
}

