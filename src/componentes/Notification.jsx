import { useEffect } from 'react'

const Notification = ({ mensaje, tipo, onOcultar }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onOcultar()
    }, 3000) 

    return () => clearTimeout(timer)
  }, [onOcultar])

  return (
    <div className={`notification ${tipo}`}>
      <span className="notification-icon">
        {tipo === 'success' ? '✅' : '⚠️'}
      </span>
      <span className="notification-mensaje">{mensaje}</span>
      <button className="notification-cerrar" onClick={onOcultar}>
        ×
      </button>
    </div>
  )
}

export default Notification