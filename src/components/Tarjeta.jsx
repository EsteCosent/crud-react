

function Tarjeta({ tarea, onBorrar, onMover }) {
  return (
    <div className="tarjeta">
      <h3>{tarea.titulo}</h3>
      <p>{tarea.descripcion}</p>
      
      <div className="acciones">
      <button onClick={() => onBorrar(tarea.id)}>Borrar</button>
      {tarea.estado !== "por-hacer" && (
        <button onClick={() => onMover(tarea.id, "por-hacer")}>Mover a Por Hacer</button>
      )}
      {tarea.estado !== "en-curso" && (
        <button onClick={() => onMover(tarea.id, "en-curso")}>Mover a En Curso</button>
      )}
     {tarea.estado !== "hecho" && (
        <button onClick={() => onMover(tarea.id, "hecho")}>Mover a Hecho</button>
      )}
      </div>
    </div>
  );
}

export default Tarjeta;