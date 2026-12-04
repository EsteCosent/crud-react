import Tarjeta from './Tarjeta'

function Columna({ titulo, tareas, onBorrar }) {
  return (
    <div  className="columna">
      <h2>{titulo}</h2>
      {tareas.map((t) => (
        <Tarjeta key={t.id} tarea={t} onBorrar={onBorrar} />
      ))}
    </div>
  );
}

export default Columna;