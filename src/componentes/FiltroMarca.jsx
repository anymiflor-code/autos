const FiltroMarca = ({ marcas, marcaSeleccionada, onMarcaChange }) => {
  return (
    <div className="filtro-marca">
      <label htmlFor="selectMarca">Filtrar por marca: </label>
      <select 
        id="selectMarca"
        value={marcaSeleccionada} 
        onChange={(e) => onMarcaChange(e.target.value)}
        className="select-marca"
      >
        <option value="">Todas las marcas</option>
        {marcas.map(marca => (
          <option key={marca} value={marca}>
            {marca}
          </option>
        ))}
      </select>
    </div>
  )
}

export default FiltroMarca
