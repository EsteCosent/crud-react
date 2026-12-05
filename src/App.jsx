import { useState } from 'react'
import './App.css'
import Columna from "./components/Columna";
import FormularioTarea from './components/FormularioTarea';

function App() {
  const [tareas, setTareas] = useState([
    { id: 1, titulo: 'Extraer informacion', descripcion: 'Extraer datos de la fuente', estado: "en-curso" },
    { id: 2, titulo: 'Limpiar datos', descripcion: 'Limpiar y preprocesar los datos extraidos', estado: "por-hacer" },
    { id: 3, titulo: 'analizar informacion', descripcion: 'Analizar los datos limpiados', estado: "por-hacer" },
    { id: 4, titulo: 'Visualizar informacion', descripcion: 'Visualizar los datos analizados', estado: "hecho" },
  ])
  function agregarTarea(titulo, descripcion) {
  const nueva = { id: Date.now(), titulo, descripcion, estado: "por-hacer" };
  setTareas([...tareas, nueva]);
  }
  function borrarTarea(id) {
  setTareas(tareas.filter((t) => t.id !== id));
  }
  
  function moverTarea(id, nuevoEstado) {
  setTareas(
    tareas.map((t) => (t.id === id ? { ...t, estado: nuevoEstado } : t))
  );
  }

  return (
    <div className="App">
      <h1>Tablero de Tareas</h1>
      <FormularioTarea onAgeregarTarea={agregarTarea} />
    <div className="tablero">
    <Columna titulo="Por hacer" tareas={tareas.filter((t) => t.estado === "por-hacer")} onBorrar={borrarTarea} onMover={moverTarea} />
    <Columna titulo="En curso" tareas={tareas.filter((t) => t.estado === "en-curso")} onBorrar={borrarTarea} onMover={moverTarea} />
    <Columna titulo="Hecho" tareas={tareas.filter((t) => t.estado === "hecho")} onBorrar={borrarTarea} onMover={moverTarea} />
    </div>
  </div>
  );
 
}

export default App
