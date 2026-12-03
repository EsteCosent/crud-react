function Tarjeta({ tarea }) {
  return (
    <div>
      <h2>{tarea.titulo}</h2>
      <p>{tarea.descripcion}</p>
      <span>{tarea.estado}</span>
    </div>
  );
}

export default Tarjeta;