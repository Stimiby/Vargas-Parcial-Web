import { useEffect, useRef, useState } from 'react'
import CatalogoTalleres from './components/CatalogoTalleres/CatalogoTalleres.jsx'
import FichaInscripcion from './components/FichaInscripción/FichaInscripción.jsx'
import './App.css'

function App() {
  const [tallerSeleccionado, setTallerSeleccionado] = useState(null)
  const formulario = useRef(null)

  useEffect(() => {
    if (tallerSeleccionado) formulario.current?.focus()
  }, [tallerSeleccionado])

  return (
    <>
      <header className="cabecera">
        <a className="marca" href="#inicio">
          <span className="marca__icono" aria-hidden="true">A</span>
          Aula Abierta
        </a>
        <nav aria-label="Navegación principal">
          <a href="#catalogo">Catálogo</a>
          <a href="#inscripcion">Inscripción</a>
        </nav>
      </header>

      <main id="inicio" className="contenedor">
        <section className="portada" aria-labelledby="titulo-portada">
          <div className="portada__contenido">
            <p className="portada__categoria">Talleres universitarios</p>
            <h1 id="titulo-portada">Aprende haciendo<span>.</span></h1>
            <p>Explora el catálogo, elige un taller y reserva tu lugar desde el formulario de inscripción.</p>
            <a className="accion" href="#catalogo">Explorar talleres <span aria-hidden="true">↓</span></a>
          </div>
          <div className="portada__arte" aria-hidden="true">
            <div className="portada__hoja portada__hoja--fondo"></div>
            <div className="portada__hoja portada__hoja--frente">
              <span>✳</span>
              <i></i><i></i><i></i>
            </div>
          </div>
        </section>

        <div className="panel">
          <CatalogoTalleres
            onSeleccionarTaller={setTallerSeleccionado}
            tallerSeleccionado={tallerSeleccionado}
          />
          <aside id="inscripcion" className="panel__inscripcion" aria-label="Inscripción">
            {tallerSeleccionado ? (
              <div ref={formulario} tabIndex={-1} aria-label="Formulario de inscripción">
                <FichaInscripcion key={tallerSeleccionado.id} taller={tallerSeleccionado} />
              </div>
            ) : (
              <section className="guia" aria-labelledby="titulo-guia">
                <h2 id="titulo-guia">Tu inscripción</h2>
                <p>Elige un taller del catálogo para abrir el formulario.</p>
                <ol>
                  <li>Revisa el instructor y el horario.</li>
                  <li>Completa tus datos de contacto.</li>
                  <li>Confirma y espera el mensaje de registro.</li>
                </ol>
              </section>
            )}
          </aside>
        </div>
      </main>
    </>
  )
}

export default App
