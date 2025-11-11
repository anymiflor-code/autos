import { useEffect, useState } from 'react'
import TablaAutos from './componentes/TablaAutos'
import FiltroMarca from './componentes/FiltroMarca'
import BarraBusqueda from './componentes/BarraBusqueda'
import ModalEditar from './componentes/ModalEditar'
import ModalAgregar from './componentes/ModalAgregar'
import Notification from './componentes/Notification'
import './index.css'

const App = () => {
  const [autos, setAutos] = useState([])
  const [marcaSeleccionada, setMarcaSeleccionada] = useState('')
  const [valorBusqueda, setValorBusqueda] = useState('')
  const [autoEditando, setAutoEditando] = useState(null)
  const [mostrarModalAgregar, setMostrarModalAgregar] = useState(false)
  const [notificacion, setNotificacion] = useState({ 
    mostrar: false, 
    mensaje: '', 
    tipo: '' 
  })

  useEffect(() => {
    cargarAutos()
  }, [])

  const cargarAutos = () => {
    fetch('http://localhost:3001/autos')
      .then((res) => res.json())
      .then((data) => setAutos(data))
      .catch((err) => console.error("Error al cargar los autos:", err))
  }

  const marcas = [...new Set(autos.map(auto => auto.marca))].sort()

  const buscarEnAuto = (auto, termino) => {
    const terminoLower = termino.toLowerCase()
    
    return (
      auto.marca.toLowerCase().includes(terminoLower) ||
      auto.modelo.toLowerCase().includes(terminoLower) ||
      auto.color.toLowerCase().includes(terminoLower) ||
      auto.anio.toString().includes(termino) ||
      auto.precio.toString().includes(termino)
    )
  }

  const autosFiltrados = autos.filter(auto => {
    const coincideMarca = marcaSeleccionada ? auto.marca === marcaSeleccionada : true
    const coincideBusqueda = valorBusqueda ? buscarEnAuto(auto, valorBusqueda) : true
    
    return coincideMarca && coincideBusqueda
  })

  const mostrarNotificacion = (mensaje, tipo = 'success') => {
    setNotificacion({ 
      mostrar: true, 
      mensaje, 
      tipo 
    })
  }

  const ocultarNotificacion = () => {
    setNotificacion({ 
      mostrar: false, 
      mensaje: '', 
      tipo: '' 
    })
  }

  const handleEditar = (auto) => {
    setAutoEditando(auto)
  }

  const handleGuardarEdicion = (autoActualizado) => {
    fetch(`http://localhost:3001/autos/${autoActualizado.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(autoActualizado)
    })
      .then(res => res.json())
      .then(() => {
        const autosActualizados = autos.map(auto => 
          auto.id === autoActualizado.id ? autoActualizado : auto
        )
        setAutos(autosActualizados)
        setAutoEditando(null)
        mostrarNotificacion(`✅ ${autoActualizado.marca} ${autoActualizado.modelo} actualizado correctamente`)
      })
      .catch(err => {
        console.error("Error al editar auto:", err)
        mostrarNotificacion('❌ Error al actualizar el auto', 'error')
      })
  }

  const handleEliminar = (id) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este auto?')) {
      const autoEliminado = autos.find(auto => auto.id === id)
      
      fetch(`http://localhost:3001/autos/${id}`, {
        method: 'DELETE'
      })
        .then(() => {
          const autosActualizados = autos.filter(auto => auto.id !== id)
          setAutos(autosActualizados)
          mostrarNotificacion(`🗑️ ${autoEliminado.marca} ${autoEliminado.modelo} eliminado correctamente`)
        })
        .catch(err => {
          console.error("Error al eliminar auto:", err)
          mostrarNotificacion('❌ Error al eliminar el auto', 'error')
        })
    }
  }

  const handleAgregarAuto = (nuevoAuto) => {
    fetch('http://localhost:3001/autos', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(nuevoAuto)
    })
      .then(res => res.json())
      .then(autoGuardado => {
        setAutos([...autos, autoGuardado])
        setMostrarModalAgregar(false)
        mostrarNotificacion(`🚗 ${autoGuardado.marca} ${autoGuardado.modelo} agregado correctamente`)
      })
      .catch(err => {
        console.error("Error al agregar auto:", err)
        mostrarNotificacion('❌ Error al agregar el auto', 'error')
      })
  }

  return (
    <div className="contenedor">
      <div className="header-contenedor">
        <div className="header-info">
          <h1>Catálogo de Autos</h1>
          <div className="contador-autos">
            <span className="contador-numero">{autosFiltrados.length}</span>
            <span className="contador-texto">
              {autosFiltrados.length === 1 ? 'auto' : 'autos'} 
              {marcaSeleccionada || valorBusqueda ? ' encontrados' : ' en total'}
            </span>
          </div>
        </div>
        <button 
          className="btn-agregar"
          onClick={() => setMostrarModalAgregar(true)}
        >
          + Agregar Auto
        </button>
      </div>
      
      <div className="filtros-contenedor">
        <FiltroMarca 
          marcas={marcas}
          marcaSeleccionada={marcaSeleccionada}
          onMarcaChange={setMarcaSeleccionada}
        />
        
        <BarraBusqueda 
          valorBusqueda={valorBusqueda}
          onBuscarChange={setValorBusqueda}
        />
      </div>
      
      <TablaAutos 
        autos={autosFiltrados}
        onEditar={handleEditar}
        onEliminar={handleEliminar}
      />

      {autoEditando && (
        <ModalEditar
          auto={autoEditando}
          onGuardar={handleGuardarEdicion}
          onCancelar={() => setAutoEditando(null)}
        />
      )}

      {mostrarModalAgregar && (
        <ModalAgregar
          onGuardar={handleAgregarAuto}
          onCancelar={() => setMostrarModalAgregar(false)}
        />
      )}

      {notificacion.mostrar && (
        <Notification
          mensaje={notificacion.mensaje}
          tipo={notificacion.tipo}
          onOcultar={ocultarNotificacion}
        />
      )}
    </div>
  )
}

export default App


