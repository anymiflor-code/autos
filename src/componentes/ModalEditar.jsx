import { useState, useEffect } from 'react'

const ModalEditar = ({ auto, onGuardar, onCancelar }) => {
  const [formData, setFormData] = useState({
    marca: '',
    modelo: '',
    anio: '',
    precio: '',
    color: ''
  })

  useEffect(() => {
    if (auto) {
      setFormData({
        marca: auto.marca,
        modelo: auto.modelo,
        anio: auto.anio,
        precio: auto.precio,
        color: auto.color
      })
    }
  }, [auto])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: name === 'precio' || name === 'anio' ? Number(value) : value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onGuardar({ ...auto, ...formData })
  }

  if (!auto) return null

  return (
    <div className="modal-overlay">
      <div className="modal-contenido">
        <h2>Editar Auto</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Marca:</label>
            <input
              type="text"
              name="marca"
              value={formData.marca}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Modelo:</label>
            <input
              type="text"
              name="modelo"
              value={formData.modelo}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Año:</label>
            <input
              type="number"
              name="anio"
              value={formData.anio}
              onChange={handleChange}
              min="2000"
              max="2024"
              required
            />
          </div>
          
          <div className="form-group">
            <label>Precio:</label>
            <input
              type="number"
              name="precio"
              value={formData.precio}
              onChange={handleChange}
              min="0"
              required
            />
          </div>
          
          <div className="form-group">
            <label>Color:</label>
            <input
              type="text"
              name="color"
              value={formData.color}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="modal-botones">
            <button type="submit" className="btn-guardar">
              Guardar
            </button>
            <button 
              type="button" 
              className="btn-cancelar"
              onClick={onCancelar}
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ModalEditar
