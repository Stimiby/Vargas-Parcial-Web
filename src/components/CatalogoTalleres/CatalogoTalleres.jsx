import { useState, useEffect } from 'react'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '../../firebase/config.js'
import './CatalogoTalleres.css'

function CatalogoTalleres({ onSeleccionarTaller, tallerSeleccionado }) {
  const [talleres, setTalleres] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(false)
  const [intento, setIntento] = useState(0)

  useEffect(() => {
    let activo = true

    async function cargarTalleres() {
      try {
        const resultado = await getDocs(collection(db, 'talleres'))

        if (activo) {
          setTalleres(resultado.docs.map((documento) => ({
            ...documento.data(),
            id: documento.id,
          })))
        }
      } catch {
        if (activo) setError(true)
      } finally {
        if (activo) setCargando(false)
      }
    }

    cargarTalleres()

    return () => {
      activo = false
    }
  }, [intento])

  return (
    <section id="catalogo" className="catalogo-talleres" aria-labelledby="titulo-talleres">
      <h2 id="titulo-talleres">Talleres disponibles</h2>

      {cargando && <p className="catalogo-talleres__estado" role="status">Cargando talleres...</p>}
      {error && (
        <div className="catalogo-talleres__estado">
          <p role="alert">No se pudo cargar el catálogo.</p>
          <button
            type="button"
            className="catalogo-talleres__boton"
            onClick={() => {
              setError(false)
              setCargando(true)
              setIntento(intento + 1)
            }}
          >
            Volver a intentar
          </button>
        </div>
      )}
      {!cargando && !error && talleres.length === 0 && (
        <p className="catalogo-talleres__estado" role="status">No hay talleres disponibles.</p>
      )}

      <div className="catalogo-talleres__lista">
        {talleres.map((taller) => (
          <article
            className="catalogo-talleres__tarjeta"
            key={taller.id}
            data-seleccionado={tallerSeleccionado?.id === taller.id}
          >
            <h3>{taller.titulo}</h3>
            <p><strong>Instructor:</strong> {taller.instructor}</p>
            <p><strong>Horario:</strong> {taller.horario}</p>
            <button
              type="button"
              className="catalogo-talleres__boton"
              aria-pressed={tallerSeleccionado?.id === taller.id}
              onClick={() => onSeleccionarTaller(taller)}
            >
              Inscribirse a Taller
            </button>
          </article>
        ))}
      </div>
    </section>
  )
}

export default CatalogoTalleres
