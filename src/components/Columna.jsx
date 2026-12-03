import Tarjeta from './Tarjeta'

function Columna({ titulo, tareas}) {
  return (
    <div  className="columna">
      <h2>{titulo}</h2>
      {tareas.map((t) => (
        <Tarjeta key={t.id} tarea={t} />
      ))}
    </div>
  );
}

export default Columna;