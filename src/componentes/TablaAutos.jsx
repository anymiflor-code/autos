import FilaAuto from './FilaAutos'

const TablaAutos = ({ autos, onEditar, onEliminar }) => {
  return (
    <table className="tabla-autos">
      <thead>
        <tr>
          <th>Marca</th>
          <th>Modelo</th>
          <th>Año</th>
          <th>Precio</th>
          <th>Color</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {autos.map(auto => (
          <FilaAuto 
            key={auto.id} 
            auto={auto}
            onEditar={onEditar}
            onEliminar={onEliminar}
          />
        ))}
      </tbody>
    </table>
  )
}

export default TablaAutos