import { useState } from "react";


function FormularioTarea({ onAgeregarTarea }) {
  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");
    function manejarEnvio(e) {
        e.preventDefault();
        if (titulo.trim() === "") {
            return;
        }
        onAgeregarTarea(titulo, descripcion);
        setTitulo("");
        setDescripcion("");
    
      }
      return (
        <form ClassName="formulario-tarea" onSubmit={manejarEnvio}>
            <input 
                type="text"
                placeholder="Titulo"
                value={titulo}
                onChange={(e) => setTitulo(e.target.value)}
            />
            <input
                type="text"
                placeholder="Descripcion"
                value={descripcion}
                onChange={(e) => setDescripcion(e.target.value)}
            />
            <button type="submit">Agregar Tarea</button>
        </form>
      );
    }

    
export default FormularioTarea;