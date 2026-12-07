import { useEffect, useMemo, useState } from "react";
import type { instrumento } from "./components/modelo";
import { Forma } from "./components/instrumentosForm";
import { Campos } from "./components/intrumentoCampos";
import { eliminarInstrumento, guardarInstrumento, obtenerInstrumentos } from "./components/api";

export default function Controlador(){
    const [ultimoID, setID] = useState<number>(1)
    const [busqueda, setBusqueda] = useState<string>(() => localStorage.getItem("busquedaInstrumentos") ?? "")
    const [instrumentos, setInstrumentos] = useState<instrumento[]>([])
    const [cargando, setCarga] = useState<boolean>(true)
    const [error, setError] = useState<string | null>(null)
    const [editando, setEditando] = useState<boolean>(false)
    const [editado, setEditado] = useState<instrumento | null>(null)


    function editar(editado:instrumento){
        setEditando(true)
        setEditado(editado)
    }
    async function eliminar(id:number){
        try{
            await eliminarInstrumento(id)
            setInstrumentos(actuales => actuales.filter(i => i.id !== id))
            if(editado?.id === id){
                setEditando(false)
                setEditado(null)
            }
        } catch(e){
            setError(e instanceof Error ? e.message : "No se pudo eliminar")
        }
    }
    async function guardar(instrumento:instrumento, editando:boolean){
        try{
            const guardado = await guardarInstrumento(instrumento, editando)
            setInstrumentos(actuales => editando
                ? actuales.map(i => i.id === guardado.id ? guardado : i)
                : [...actuales, guardado])
            setEditando(false)
            setEditado(null)
        } catch(e){
            setError(e instanceof Error ? e.message : "No se pudo guardar")
        }
    }
    const instrumentosFiltrados = useMemo(() => instrumentos.filter(i =>
        `${i.nombre} ${i.familia}`.toLowerCase().includes(busqueda.toLowerCase().trim())
    ), [instrumentos, busqueda])
    useEffect(() => {
        localStorage.setItem("busquedaInstrumentos", busqueda)
    }, [busqueda])
    useEffect(()=>{
         async function conectar(){
            try{
                setInstrumentos(await obtenerInstrumentos())
            }
            catch(e){
                setError(e instanceof Error ? e.message: "Error desconocido")
            }
            finally{
                setTimeout(() => {
                    setCarga(false)
                },1500)
            }
        }
        conectar()
    },[])

    useEffect(()=>{
        setID(instrumentos.reduce((maximo, i) => Math.max(maximo, i.id), 0) + 1)
    },[instrumentos])

    return(
        <div>
            {cargando && <b>Cargando</b>}
            {error && <p role="alert">{error}</p>}

            {(!cargando) && 
            <div>
                
                <Campos instrumento={editado} editando={editando} ultimoId={ultimoID} onGuardar={guardar}/>
                <input value={busqueda} onChange={e => setBusqueda(e.target.value)} placeholder="Buscar instrumento"/>
                <Forma instrumentos={instrumentosFiltrados} onEditar={editar} onEliminar={eliminar}/>



                {(instrumentos.length === 0 && busqueda.length === 0 )&& <b>Lista de instrumentos vacía</b>}
                {(busqueda.length > 0 && instrumentosFiltrados.length === 0) && <b>No existe dicho instrumento</b>}
            </div>}
        </div>
    )
}