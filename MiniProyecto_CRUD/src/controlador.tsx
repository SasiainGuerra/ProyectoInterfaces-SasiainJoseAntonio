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
    <div>
      {cargando && <b>Cargando</b>}
      {error && <p role="alert">{error}</p>}

      {!cargando && (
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
          <input
            value={busqueda}
            onChange={(event) => setBusqueda(event.target.value)}
            placeholder="Buscar instrumento"
          />
          <button onClick={() => cambiarModo()}>Visibilidad: {modeTabla?"Tabla":"Cards"}</button>
          <button onClick={iniciarCreacion} disabled={creando || editando || guardando}>Nueva moto</button>
          <Forma
            instrumentos={instrumentosFiltrados}
            modeTabla={modeTabla}
            onEditar={editar}
            onEliminar={eliminar}
            bloqueado={creando || editando || guardando}
          />

          {instrumentos.length === 0 && busqueda.length === 0 && (
            <b>Lista de instrumentos vací­a</b>
          )}
          {busqueda.length > 0 && instrumentosFiltrados.length === 0 && (
            <b>No existe dicho instrumento</b>
          )}
        </div>
      )}
    </div>
  )
}
