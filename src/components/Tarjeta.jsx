

function Tarjeta({ tarea, onBorrar }) {
  return (
    <div className="tarjeta">
      <h2>{tarea.titulo}</h2>
      <p>{tarea.descripcion}</p>
      <span>{tarea.estado}</span>
      <button onClick={() => onBorrar(tarea.id)}>Borrar</button>
    </div>
  );
}

export default Tarjeta;