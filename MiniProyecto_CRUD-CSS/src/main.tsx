import "./index.css"
import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import Controlador from "./controlador"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Controlador />
  </StrictMode>,
)

