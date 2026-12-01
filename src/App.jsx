import { useEffect, useRef, useState } from 'react'
import { PALABRAS } from './palabras.js'

const CONSONANTES = [
  'B', 'C', 'D', 'F', 'G', 'H', 'J', 'K', 'L', 'M', 'N',
  'Ñ', 'P', 'Q', 'R', 'S', 'T', 'V', 'W', 'X', 'Y', 'Z',
]
const PALABRAS_POR_CARTA = 6
const CLAVE = 'el-reto:estado'

function aleatorio(lista) {
  return lista[Math.floor(Math.random() * lista.length)]
}

function nuevaConsonante(actual) {
  return aleatorio(CONSONANTES.filter((c) => c !== actual))
}

function nuevaCarta() {
  const unicas = [...new Set(PALABRAS)]
  // Fisher–Yates para barajar
  for (let i = unicas.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[unicas[i], unicas[j]] = [unicas[j], unicas[i]]
  }
  return unicas.slice(0, PALABRAS_POR_CARTA)
}

// Las palabras se tachan en orden, así que basta con guardar cuántas van acertadas
function estadoInicial() {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE))
    if (
      guardado &&
      Array.isArray(guardado.carta) &&
      guardado.carta.length === PALABRAS_POR_CARTA &&
      Number.isInteger(guardado.acertadas) &&
      guardado.acertadas >= 0 &&
      guardado.acertadas <= PALABRAS_POR_CARTA &&
      CONSONANTES.includes(guardado.letra)
    ) {
      return guardado
    }
  } catch {
    // sin almacenamiento disponible: empezamos de cero
  }
  return { carta: nuevaCarta(), acertadas: 0, letra: aleatorio(CONSONANTES) }
}

function IconoRecargar() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none"
      stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 12a9 9 0 0 1 15.5-6.2L21 8" />
      <path d="M21 3v5h-5" />
      <path d="M21 12a9 9 0 0 1-15.5 6.2L3 16" />
      <path d="M3 21v-5h5" />
    </svg>
  )
}

export default function App() {
  const [estado, setEstado] = useState(estadoInicial)
  const [reparto, setReparto] = useState(0) // cambia para animar el reparto de carta
  const [sacude, setSacude] = useState(null) // fila que tiembla al tocarla fuera de orden
  const dialogo = useRef(null)
  const { carta, acertadas, letra } = estado

  // Recordar la carta y el progreso aunque se cierre la página
  useEffect(() => {
    try {
      localStorage.setItem(CLAVE, JSON.stringify(estado))
    } catch {
      // ignorar
    }
  }, [estado])

  const cambiarLetra = () => {
    setEstado((e) => ({ ...e, letra: nuevaConsonante(e.letra) }))
    navigator.vibrate?.(20)
  }

  const tocarPalabra = (i) => {
    if (i === acertadas) {
      // La que toca: se tacha
      setEstado((e) => ({ ...e, acertadas: e.acertadas + 1 }))
      navigator.vibrate?.(15)
    } else if (i === acertadas - 1) {
      // La última tachada: se puede destachar por si fue un error
      setEstado((e) => ({ ...e, acertadas: e.acertadas - 1 }))
    } else {
      // Fuera de orden: no se permite
      setSacude(i)
      navigator.vibrate?.([30, 40, 30])
    }
  }

  const pedirCartaNueva = () => dialogo.current?.showModal()

  const cerrarDialogo = (e) => {
    if (e.target.returnValue === 'ok') {
      setEstado((s) => ({ ...s, carta: nuevaCarta(), acertadas: 0 }))
      setReparto((r) => r + 1)
    }
  }

  const completa = acertadas === PALABRAS_POR_CARTA

  return (
    <main className="app">
      <section key={reparto} className="carta" aria-label="Tu carta">
        {/* Formas decorativas */}
        <span className="deco deco-1" aria-hidden="true" />
        <span className="deco deco-2" aria-hidden="true" />
        <span className="deco deco-3" aria-hidden="true" />
        <span className="deco deco-4" aria-hidden="true" />
        <span className="deco deco-5" aria-hidden="true" />

        <header className="cabecera">
          <h1 className="marca">
            <span className="punto amarillo" aria-hidden="true" />
            El Reto
            <span className="punto turquesa" aria-hidden="true" />
          </h1>

          <button
            type="button"
            className="ficha"
            onClick={cambiarLetra}
            aria-label={`Consonante ${letra}. Toca para cambiarla`}
          >
            <span key={letra} className="ficha-letra">{letra}</span>
          </button>
          <p className="ayuda">Toca la letra para cambiarla</p>
        </header>

        <ol className="palabras">
          {carta.map((palabra, i) => {
            const hecha = i < acertadas
            const actual = i === acertadas
            return (
              <li
                key={palabra}
                className={[
                  'fila',
                  `fila-${(i % 3) + 1}`,
                  hecha && 'hecha',
                  actual && 'actual',
                  sacude === i && 'sacude',
                ].filter(Boolean).join(' ')}
                onClick={() => tocarPalabra(i)}
                onAnimationEnd={() => sacude === i && setSacude(null)}
                role="checkbox"
                aria-checked={hecha}
                aria-disabled={!hecha && !actual}
              >
                <span className="num">{i + 1}</span>
                <span className="texto">{palabra}</span>
                <span className="check" aria-hidden="true">{hecha ? '✓' : ''}</span>
              </li>
            )
          })}
        </ol>

        <footer className="pie">
          <div className="pie-textos">
            <span className={completa ? 'completa' : ''}>
              {completa ? '¡Carta completada! 🎉' : `${acertadas} de ${PALABRAS_POR_CARTA} acertadas`}
            </span>
            <span>Toca para tachar</span>
          </div>
          <div className="barra" aria-hidden="true">
            <div className="barra-relleno" style={{ width: `${(acertadas / PALABRAS_POR_CARTA) * 100}%` }} />
          </div>
        </footer>
      </section>

      <button type="button" className="nueva" onClick={pedirCartaNueva}>
        <IconoRecargar />
        Nueva carta
      </button>
      <p className="ayuda-final">Toca una palabra para marcarla · pulsa la letra para cambiarla</p>

      <dialog ref={dialogo} className="dialogo" onClose={cerrarDialogo}>
        <form method="dialog">
          <p>
            ¿Seguro que quieres una carta nueva?
            <br />
            <small>Perderás la carta actual y su progreso.</small>
          </p>
          <div className="acciones">
            <button value="cancelar" className="btn-sec">Cancelar</button>
            <button value="ok" className="btn-pri">Sí, nueva</button>
          </div>
        </form>
      </dialog>
    </main>
  )
}
