import { useState } from 'react'
import './App.css'
import Tarjeta from './components/Tarjeta'
import Columna from "./components/Columna";

function App() {
  const [tareas, setTareas] = useState([
    { id: 1, titulo: 'Extraer informacion', descripcion: 'Extraer datos de la fuente', estado: "en-curso" },
    { id: 2, titulo: 'Limpiar datos', descripcion: 'Limpiar y preprocesar los datos extraidos', estado: "por-hacer" },
    { id: 3, titulo: 'analizar informacion', descripcion: 'Analizar los datos limpiados', estado: "por-hacer" },
  ])

  return (
    <div className="tablero">
    <Columna titulo="Por hacer" tareas={tareas.filter((t) => t.estado === "por-hacer")} />
    <Columna titulo="En curso" tareas={tareas.filter((t) => t.estado === "en-curso")} />
    <Columna titulo="Hecho" tareas={tareas.filter((t) => t.estado === "hecho")} />
  </div>
  )
}

export default App
