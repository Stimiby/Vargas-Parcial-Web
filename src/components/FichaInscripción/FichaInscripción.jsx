import { useRef, useState } from 'react'
import { addDoc, collection } from 'firebase/firestore'
import { db } from '../../firebase/config.js'
import './FichaInscripción.css'

function FichaInscripcion({ taller }) {
  const [guardando, setGuardando] = useState(false)
  const [error, setError] = useState('')
  const [confirmacion, setConfirmacion] = useState('')
  const envioEnCurso = useRef(false)

  async function guardarInscripcion(evento) {
    evento.preventDefault()
    if (envioEnCurso.current) return

    const formulario = evento.currentTarget
    const datos = new FormData(formulario)
    const participante = datos.get('participante').trim()
    const programaAcademico = datos.get('programaAcademico').trim()
    const telefono = datos.get('telefono').trim()

    setError('')
    setConfirmacion('')

    if (!participante || !programaAcademico || !telefono) {
      setError('Completa el nombre, el programa académico y el teléfono.')
      return
    }

    if (typeof taller.titulo !== 'string' || !taller.titulo.trim() ||
        typeof taller.instructor !== 'string' || !taller.instructor.trim()) {
      setError('El taller seleccionado no tiene un título o instructor válido.')
      return
    }

    envioEnCurso.current = true
    setGuardando(true)

    try {
      await addDoc(collection(db, 'inscripciones_talleres'), {
        tallerTitulo: taller.titulo,
        instructor: taller.instructor,
        participante,
        programaAcademico,
        telefono,
      })

      formulario.reset()
      setConfirmacion('Tu inscripción se guardó correctamente.')
    } catch {
      setError('No se pudo guardar la inscripción. Inténtalo de nuevo.')
    } finally {
      envioEnCurso.current = false
      setGuardando(false)
    }
  }

  return (
    <section className="inscripcion-taller" aria-labelledby="titulo-inscripcion">
      <h2 id="titulo-inscripcion">Inscripción al taller</h2>
      <p><strong>Taller:</strong> {taller.titulo}</p>
      <p><strong>Instructor:</strong> {taller.instructor}</p>

      <form onSubmit={guardarInscripcion}>
        <fieldset disabled={guardando}>
          <label>
            Nombre del participante
            <input name="participante" autoComplete="name" required />
          </label>

          <label>
            Programa académico
            <input name="programaAcademico" required />
          </label>

          <label>
            Teléfono
            <input name="telefono" type="tel" autoComplete="tel" required />
          </label>

          <button type="submit">
            {guardando ? 'Guardando inscripción...' : 'Confirmar inscripción'}
          </button>
        </fieldset>
      </form>

      {error && <p role="alert">{error}</p>}
      {confirmacion && <p role="status">{confirmacion}</p>}
    </section>
  )
}

export default FichaInscripcion
