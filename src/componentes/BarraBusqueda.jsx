const BarraBusqueda = ({ valorBusqueda, onBuscarChange }) => {
  return (
    <div className="barra-busqueda">
      <label htmlFor="inputBusqueda">Buscar auto: </label>
      <input
        id="inputBusqueda"
        type="text"
        placeholder="Buscar por marca, modelo, año, color..."
        value={valorBusqueda}
        onChange={(e) => onBuscarChange(e.target.value)}
        className="input-busqueda"
      />
    </div>
  )
}

export default BarraBusqueda