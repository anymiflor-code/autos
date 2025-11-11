import { useState } from 'react'

const ModalAgregar = ({ onGuardar, onCancelar }) => {
  const [formData, setFormData] = useState({
    marca: '',
    modelo: '',
    anio: new Date().getFullYear(),
    precio: '',
    color: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: name === 'precio' || name === 'anio' ? Number(value) : value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onGuardar(formData)
  }

  return (
    <div className="modal-overlay">
      <div className="modal-contenido">
        <h2>Agregar Nuevo Auto</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Marca:</label>
            <input
              type="text"
              name="marca"
              value={formData.marca}
              onChange={handleChange}
              required
              placeholder="Ej: Toyota, Honda, Ford..."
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
              placeholder="Ej: Corolla, Civic, Mustang..."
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
              placeholder="Ej: 350000"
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
              placeholder="Ej: Rojo, Negro, Azul..."
            />
          </div>
          
          <div className="modal-botones">
            <button type="submit" className="btn-guardar">
              Agregar Auto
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

export default ModalAgregar