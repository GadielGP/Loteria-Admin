"use client"
import { useState, useEffect } from "react"

const palabras = [
  "Motivación",
  "Liderazgo",
  "Comunicación",
  "Trabajo en equipo",
  "Clima laboral",
  "Relaciones informales",
  "Satisfacción laboral",
  "Productividad",
  "Supervisión",
  "Dinámica de grupo",
  "Sentido de pertenencia",
  "Incentivos sociales",
  "Participación",
  "Comportamiento humano",
  "Organización informal",
  "Experimentos de Hawthorne"
]

function mezclarArray(array: string[]) {
  return [...array].sort(() => Math.random() - 0.5)
}

export default function Home() {
  const [carton, setCarton] = useState<string[]>([])
  const [seleccionadas, setSeleccionadas] = useState<string[]>([])
  const [modoJuego, setModoJuego] = useState("completa")
  const [ganador, setGanador] = useState(false)

  useEffect(() => {
    generarLoteria()
  }, [])

  const generarLoteria = () => {
    const mezcladas = mezclarArray(palabras)
    setCarton(mezcladas.slice(0, 16))
    setSeleccionadas([])
    setGanador(false)
  }

  const verificarGanador = (seleccion: string[]) => {
    const indices = carton.map((p, i) =>
      seleccion.includes(p) ? i : null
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

    if (modoJuego === "completa") {
      if (seleccion.length === 16) return true
    }

    if (modoJuego === "linea") {
      if (
        filas.some(tiene) ||
        columnas.some(tiene)
      ) return true
    }

    if (modoJuego === "diagonal") {
      if (diagonales.some(tiene)) return true
    }

    return false
  }

  const toggleSeleccion = (palabra: string) => {
    if (ganador) return

    let nuevaSeleccion

    if (seleccionadas.includes(palabra)) {
      nuevaSeleccion = seleccionadas.filter(p => p !== palabra)
    } else {
      nuevaSeleccion = [...seleccionadas, palabra]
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

      <div className="grid grid-cols-4 gap-3 w-full max-w-md">
        {carton.map((palabra, index) => (
          <div
          key={index}
          onClick={() => toggleSeleccion(palabra)}
          className={`
            h-24 md:h-28
            flex items-center justify-center
            text-center
            px-2
            rounded-xl
            text-xs md:text-sm
            font-semibold
            text-black
            cursor-pointer
            transition
            shadow
            break-words
            leading-tight
            ${
              seleccionadas.includes(palabra)
                ? "bg-yellow-300 scale-95"
                : "bg-gray-200"
            }
          `}
        >
          {palabra}
        </div>
        ))}
      </div>

    </main>
  )
}