import { useState } from 'react'
import './App.css'
import Tarjeta from './components/Tarjeta'

function App() {
  const [tareas, setTareas] = useState([
    { id: 1, titulo: 'Extraer informacion', descripcion: 'Extraer datos de la fuente', estado: "en-curso" },
    { id: 2, titulo: 'Limpiar datos', descripcion: 'Limpiar y preprocesar los datos extraidos', estado: "por-hacer" },
    { id: 3, titulo: 'analizar informacion', descripcion: 'Analizar los datos limpiados', estado: "por-hacer" },
  ])

  return (
    <div>
      <h1>
        Lista de Tareas
      </h1>
      <ul>
        {tareas.map((tarea) => (
          <li key={tarea.id}>
            <Tarjeta tarea={tarea} />
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
