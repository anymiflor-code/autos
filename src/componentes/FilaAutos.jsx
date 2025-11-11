const FilaAuto = ({ auto, onEditar, onEliminar }) => {
  return (
    <tr>
      <td>{auto.marca}</td>
      <td>{auto.modelo}</td>
      <td>{auto.anio}</td>
      <td>${auto.precio.toLocaleString()}</td>
      <td>{auto.color}</td>
      <td>
        <button 
          className="btn-editar"
          onClick={() => onEditar(auto)}
        >
          Editar
        </button>
        <button 
          className="btn-eliminar"
          onClick={() => onEliminar(auto.id)}
        >
          Eliminar
        </button>
      </td>
    </tr>
  )
}

export default FilaAuto