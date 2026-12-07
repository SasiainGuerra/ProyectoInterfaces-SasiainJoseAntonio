import { useEffect, useState } from "react"
import type {instrumento} from "./modelo"

export interface camposProps{
    instrumento:instrumento|null
    editando:boolean
    ultimoId:number
    onGuardar: (instrumento:instrumento, editando:boolean) => void
}
export function Campos({instrumento, editando, ultimoId, onGuardar}:camposProps){
    const [editado, setEditado] = useState<instrumento | null>(null)

    const [id, setId] = useState<number>(1)
    const [nombre, setNombre] = useState<string>("")
    const [precio, setPrecio] = useState<string>("")
    const [familia, setFalmilia] = useState<string>("")
    const [disponible, setDisponible] = useState<boolean>(true)
    const [descripcion, setDescripcion] = useState<string>("")
    const [estado, setEstado] = useState<string>("Nuevo")
    const [tipoVenta, setTipoVenta] = useState<string>("Unidad")

    const [validarNom, setValNom] = useState<boolean>(false)
    const [validarPrec, setValPrec] = useState<boolean>(false)
    const [validarFam, setValFam] = useState<boolean>(false)

    // Sincroniza el formulario al seleccionar una fila o iniciar un alta.
    useEffect(()=>{
        setId(instrumento?.id ?? ultimoId)
        setNombre(instrumento?.nombre ?? "")
        setPrecio(instrumento ? instrumento.precio.toString() : "")
        setFalmilia(instrumento?.familia ?? "")
        setDisponible(instrumento?.disponible ?? true)
        setDescripcion(instrumento?.descripcion ?? "")
        setEstado(instrumento?.estado ?? "Nuevo")
        setTipoVenta(instrumento?.tipoVenta ?? "Unidad")
        setEditado(null)
    },[instrumento, ultimoId])

    function vaciarDatos(){
        setNombre("")
        setPrecio("")
        setFalmilia("")
        setDisponible(true)
        setDescripcion("")
        setEstado("Nuevo")
        setTipoVenta("Unidad")
        setValNom(false)
        setValPrec(false)
        setValFam(false)

        setEditado(null)
    }

    // Se prepara el objeto solo con campos válidos para permitir guardar.
    useEffect(()=>{
        const precioNumero = Number(precio)
        if(nombre.trim() && familia.trim() && precio.trim() && Number.isFinite(precioNumero) && precioNumero >= 0){
            setEditado({ id, nombre: nombre.trim(), precio: precioNumero, familia: familia.trim(), disponible, descripcion: descripcion.trim(), estado, tipoVenta })
        } else {
            setEditado(null)
        }
    },[id, nombre, precio, familia, disponible, descripcion, estado, tipoVenta])

    return(
        <div>
            <div>
            <input value={nombre} onChange={e => setNombre(e.target.value)} placeholder="Nombre" onBlur={() => setValNom(true)}/>
            {(validarNom && nombre.length === 0) && <b>Campo incorrecto</b>}
            </div>

            <div>
            <input type="number" min="0" step="0.01" value={precio} onChange={e => setPrecio(e.target.value)} placeholder="Precio" onBlur={() => setValPrec(true)}/>
            {(validarPrec && (!precio.trim() || !Number.isFinite(Number(precio)) || Number(precio) < 0)) && <b>Campo incorrecto</b>}
            </div>

            <div>
            <input value={familia} onChange={e => setFalmilia(e.target.value)} placeholder="Familia" onBlur={() => setValFam(true)}/>
            {(validarFam && familia.length === 0) && <b>Campo incorrecto</b>}
            </div>

            {/* Checkbox para indicar disponibilidad del instrumento. */}

            {/* Textarea para la descripción extensa. */}
            <textarea value={descripcion} onChange={e => setDescripcion(e.target.value)} placeholder="Descripción"/>

            <label>
                Disponible
                <input type="checkbox" checked={disponible} onChange={e => setDisponible(e.target.checked)}/>
            </label>

            {/* Select para elegir el estado del instrumento. */}
            <select value={estado} onChange={e => setEstado(e.target.value)}>
                <option value="Nuevo">Nuevo</option>
                <option value="Usado">Usado</option>
                <option value="Reacondicionado">Reacondicionado</option>
            </select>

            {/* Radio para elegir cómo se vende. */}
            <label>
                <input type="radio" name="tipoVenta" value="Unidad" checked={tipoVenta === "Unidad"} onChange={e => setTipoVenta(e.target.value)}/>
                Unidad
            </label>
            <label>
                <input type="radio" name="tipoVenta" value="Lote" checked={tipoVenta === "Lote"} onChange={e => setTipoVenta(e.target.value)}/>
                Lote
            </label>

            <button
                onClick={() => {
                    if(editado !== null){
                        onGuardar(editado, editando)
                        // Tras guardar, limpia el formulario para el siguiente alta.
                        vaciarDatos()
                    }
                }}
            >
                {instrumento ? "Editar": "Guardar"}
            </button>
            
        </div>
    )
}
