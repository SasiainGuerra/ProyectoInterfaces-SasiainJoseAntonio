import { useEffect, useMemo, useState } from "react"
import type { instrumento } from "./components/modelo"
import { eliminarInstrumento, guardarInstrumento, obtenerInstrumentos } from "./components/api"
import { Campos } from "./components/intrumentoCampos"
import { Forma } from "./components/instrumentosForm"

export default function Controlador() {
  const [ultimoID, setID] = useState<number>(1)
  const [busqueda, setBusqueda] = useState<string>(() => localStorage.getItem("busquedaInstrumentos") ?? "")
  const [instrumentos, setInstrumentos] = useState<instrumento[]>([])
  const [cargando, setCarga] = useState<boolean>(true)  
  const [error, setError] = useState<string | null>(null)
  const [editando, setEditando] = useState<boolean>(false)
  const [editado, setEditado] = useState<instrumento | null>(null)
  const [creando, setCreando] = useState<boolean>(false)
  const [guardando, setGuardando] = useState<boolean>(false)
  const [modeTabla, setModeTabla] = useState<boolean>(false)

  function editar(instrumentoEditado: instrumento) {
    if (creando || editando || guardando) return
    setCreando(false)
    setEditando(true)
    setEditado(instrumentoEditado)
  }

  function iniciarCreacion() {
    if (creando || editando || guardando) return
    setEditando(false)
    setEditado(null)
    setCreando(true)
  }

  function cancelar() {
    if (guardando) return
    setEditando(false)
    setEditado(null)
    setCreando(false)
  }

  async function eliminar(id: number) {
    if (creando || editando || guardando) return
    try {
      await eliminarInstrumento(id)
      setInstrumentos((actuales) => actuales.filter((instrumento) => instrumento.id !== id))

      if (editado?.id === id) {
        setEditando(false)
        setEditado(null)
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "No se pudo eliminar")
    }
  }

  async function guardar(instrumento: instrumento, estaEditando: boolean) {
    if (guardando || (estaEditando ? !editando : !creando)) return
    setGuardando(true)
    try {
      const guardado = await guardarInstrumento(instrumento, estaEditando)

      setInstrumentos((actuales) =>
        estaEditando
          ? actuales.map((item) => (item.id === guardado.id ? guardado : item))
          : [...actuales, guardado],
      )
      setEditando(false)
      setEditado(null)
      setCreando(false)
    } catch (e) {
      setError(e instanceof Error ? e.message : "No se pudo guardar")
    } finally {
      setGuardando(false)
    }
  }

  function cambiarModo(){
    if(modeTabla){
      setModeTabla(false)
    }
    else{
      setModeTabla(true)
    }
  }

  const instrumentosFiltrados = useMemo(
    () =>
      instrumentos.filter((instrumento) =>
        `${instrumento.nombre} ${instrumento.familia}`
          .toLowerCase()
          .includes(busqueda.toLowerCase().trim()),
      ),
    [instrumentos, busqueda],
  )

  useEffect(() => {
    localStorage.setItem("busquedaInstrumentos", busqueda)
  }, [busqueda])

  useEffect(() => {
    async function conectar() {
      try {
        setInstrumentos(await obtenerInstrumentos())
      } catch (e) {
        setError(e instanceof Error ? e.message : "Error desconocido")
      } finally {
        setTimeout(() => setCarga(false), 1500)
      }
    }

    conectar()
  }, [])

  useEffect(() => {
    setID(instrumentos.reduce((maximo, instrumento) => Math.max(maximo, instrumento.id), 0) + 1)
  }, [instrumentos])

  return (
    <div className="min-h-screen bg-gray-800 p-8 text-white">
      {cargando && (
        <b className="mx-auto block w-full rounded-lg bg-[#1f2937] p-4 text-center text-sm text-[#d1d5db]">
          Cargando
        </b>
      )}
      {error && (
        <p className="mx-auto w-full rounded-lg bg-[#450a0a] p-4 text-center text-sm text-[#f87171]" role="alert">
          {error}
        </p>
      )}

      {!cargando && (
        <>
          <h1 className="mb-6 text-left text-[28px] font-bold">Catálogo de Instrumentos</h1>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div>
              <Campos
                instrumento={editado}
                editando={editando}
                ultimoId={ultimoID}
                onGuardar={guardar}
                onCancelar={cancelar}
                guardando={guardando}
                activo={creando || editando}
              />
            </div>
            <div className="md:col-span-2">
              <input
                className="mb-4 w-full rounded-lg border border-[#4b5563] bg-[#1f2937] px-[14px] py-[10px] text-white focus:border-[#3b82f6] focus:outline-none"
                value={busqueda}
                onChange={(event) => setBusqueda(event.target.value)}
                placeholder="Buscar instrumento"
              />
              <div className="mb-4 flex flex-wrap gap-2">
                <button
                  className="rounded-md bg-[#374151] px-4 py-2 text-white hover:bg-[#4b5563]"
                  onClick={cambiarModo}
                >
                  Visibilidad: {modeTabla ? "Tabla" : "Cards"}
                </button>
                <button
                  className="rounded-md bg-[#2563eb] px-4 py-2 font-bold text-white hover:bg-[#1d4ed8] disabled:cursor-not-allowed disabled:opacity-50"
                  onClick={iniciarCreacion}
                  disabled={creando || editando || guardando}
                >
                  Nueva moto
                </button>
              </div>
              <Forma
                instrumentos={instrumentosFiltrados}
                modeTabla={modeTabla}
                onEditar={editar}
                onEliminar={eliminar}
                bloqueado={creando || editando || guardando}
              />

              {instrumentos.length === 0 && busqueda.length === 0 && (
                <b className="mx-auto mt-4 block w-full rounded-lg bg-[#1f2937] p-4 text-center text-sm text-[#d1d5db]">
                  Lista de instrumentos vacía
                </b>
              )}
              {busqueda.length > 0 && instrumentosFiltrados.length === 0 && (
                <b className="mx-auto mt-4 block w-full rounded-lg bg-[#1f2937] p-4 text-center text-sm text-[#d1d5db]">
                  No existe dicho instrumento
                </b>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  )
}

