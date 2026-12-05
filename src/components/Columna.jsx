import Tarjeta from './Tarjeta'

function Columna({ titulo, tareas, onBorrar, onMover }) {
  return (
    <div  className="columna">
      <h2>{titulo}</h2>
      {tareas.map((t) => (
        <Tarjeta key={t.id} tarea={t} onBorrar={onBorrar} onMover={onMover} />
      ))}
    </div>
  );
}

export default Columna;