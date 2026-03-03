"use client"
import { useState, useEffect } from "react"

const cartas = [
  { nombre: "Elton Mayo", imagen: "/imgs/elton-mayo.jpg" },
  { nombre: "Western Electric", imagen: "/imgs/western-electric.jpg" },
  { nombre: "Factores psicológicos", imagen: "/imgs/factores-psicologicos.jpg" },
  { nombre: "Grupos informales", imagen: "/imgs/grupos-informales.jpg" },
  { nombre: "Experimentos de Hawthorne", imagen: "/imgs/hawthorne.jpg" },
  { nombre: "Hombre social", imagen: "/imgs/hombre-social.jpg" },
  { nombre: "Psicología", imagen: "/imgs/psicologia.jpg" },
  { nombre: "Reconocimiento", imagen: "/imgs/reconocimiento.jpg" },
  { nombre: "Supervisión", imagen: "/imgs/supervision.jpg" },
  { nombre: "Administración científica", imagen: "/imgs/admin-cientifica.jpg" },
  { nombre: "Taylor", imagen: "/imgs/taylor.jpg" },
  { nombre: "Clima organizacional", imagen: "/imgs/clima.jpg" },
  { nombre: "Relaciones sociales", imagen: "/imgs/relaciones.jpg" },
  { nombre: "Comunicación", imagen: "/imgs/comunicacion.jpg" },
  { nombre: "Necesidad de pertenencia", imagen: "/imgs/pertenencia.jpg" },
  { nombre: "Sistema social", imagen: "/imgs/sistema-social.jpg" }
]

function mezclarArray(array: any[]) {
  return [...array].sort(() => Math.random() - 0.5)
}

export default function Home() {
  const [carton, setCarton] = useState<typeof cartas>([])
  const [seleccionadas, setSeleccionadas] = useState<string[]>([])
  const [modoJuego, setModoJuego] = useState("completa")
  const [ganador, setGanador] = useState(false)

  useEffect(() => {
    generarLoteria()
  }, [])

  const generarLoteria = () => {
    const mezcladas = mezclarArray(cartas)
    setCarton(mezcladas.slice(0, 16))
    setSeleccionadas([])
    setGanador(false)
  }

  const verificarGanador = (seleccion: string[]) => {
    const indices = carton.map((carta, i) =>
      seleccion.includes(carta.nombre) ? i : null
    )

    const tiene = (arr: number[]) =>
      arr.every(i => indices.includes(i))

    const filas = [
      [0,1,2,3],
      [4,5,6,7],
      [8,9,10,11],
      [12,13,14,15]
    ]

    const columnas = [
      [0,4,8,12],
      [1,5,9,13],
      [2,6,10,14],
      [3,7,11,15]
    ]

    const diagonales = [
      [0,5,10,15],
      [3,6,9,12]
    ]

    if (modoJuego === "completa" && seleccion.length === 16) {
      return true
    }

    if (modoJuego === "linea") {
      if (filas.some(tiene) || columnas.some(tiene)) return true
    }

    if (modoJuego === "diagonal") {
      if (diagonales.some(tiene)) return true
    }

    return false
  }

  const toggleSeleccion = (nombre: string) => {
    if (ganador) return

    let nuevaSeleccion

    if (seleccionadas.includes(nombre)) {
      nuevaSeleccion = seleccionadas.filter(p => p !== nombre)
    } else {
      nuevaSeleccion = [...seleccionadas, nombre]
    }

    setSeleccionadas(nuevaSeleccion)

    if (verificarGanador(nuevaSeleccion)) {
      setGanador(true)
    }
  }

  return (
    <main className="min-h-screen flex flex-col items-center p-4 bg-white">

      <h1 className="text-2xl md:text-3xl font-bold mb-4 text-black text-center">
        Lotería - Relaciones Humanas
      </h1>

      {/* MODOS DE JUEGO */}
      <div className="flex gap-2 mb-4 flex-wrap justify-center">
        <button
          onClick={() => setModoJuego("completa")}
          className={`px-3 py-1 rounded ${modoJuego==="completa" ? "bg-blue-600 text-white" : "bg-gray-300 text-black"}`}
        >
          Completa
        </button>

        <button
          onClick={() => setModoJuego("linea")}
          className={`px-3 py-1 rounded ${modoJuego==="linea" ? "bg-blue-600 text-white" : "bg-gray-300 text-black"}`}
        >
          Fila/Columna
        </button>

        <button
          onClick={() => setModoJuego("diagonal")}
          className={`px-3 py-1 rounded ${modoJuego==="diagonal" ? "bg-blue-600 text-white" : "bg-gray-300 text-black"}`}
        >
          Diagonal
        </button>
      </div>

      <button
        onClick={generarLoteria}
        className="bg-green-600 text-white px-5 py-2 rounded-lg mb-6 active:scale-95 transition"
      >
        Nueva Lotería
      </button>

      {ganador && (
        <div className="mb-4 text-xl font-bold text-green-600">
          🎉 ¡GANASTE! 🎉
        </div>
      )}

      {/* GRID 4x4 */}
      <div className="grid grid-cols-4 gap-3 w-full max-w-md">
        {carton.map((carta, index) => (
          <div
            key={index}
            onClick={() => toggleSeleccion(carta.nombre)}
            className={`
              h-40 sm:h-44
              flex flex-col
              rounded-xl
              cursor-pointer
              transition
              shadow
              overflow-hidden
              ${
                seleccionadas.includes(carta.nombre)
                  ? "bg-blue-300 scale-95"
                  : "bg-white"
              }
            `}
          >
            <img
              src={carta.imagen}
              alt={carta.nombre}
              className="w-full h-24 object-cover"
            />

            <div className="flex-1 flex items-center justify-center px-2 text-xs sm:text-sm font-semibold text-black text-center break-words leading-tight">
              {carta.nombre}
            </div>
          </div>
        ))}
      </div>

    </main>
  )
}