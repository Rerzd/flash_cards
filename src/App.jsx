import { useState } from "react"
import FlashCard from "./components/FlashCard"
import cards from "./data"

function App() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)

  return (
    <div className = "min-h-screen bg-gray-100 flex flex-col items-center justify-center p-8" >
      <h1 className = "text-3xl font-bold mb-8">Flash Cards</h1>
      <FlashCard 
      question = {cards[currentIndex].question}
      answer = {cards[currentIndex].answer}
      isFlipped = {isFlipped}
      onFlip ={() => setIsFlipped(!isFlipped)}
      />
      <p className = "mt-4 text-gray-500">Tarjeta {currentIndex + 1} de  {cards.length}</p>
      <div className = "flex gap-4 mt-4">
        
      <button
        className = "px-6 py-2 bg-blue-500 text-white rounded-lg disabled:opacity-4"
        disabled = {currentIndex === 0}
        onClick={() => {
          setCurrentIndex(currentIndex - 1); setIsFlipped(false)
        }}
      >
        Anterior
      </button>
      <button
        className = "px-6 py-2 bg-blue-500 text-white rounded-lg disabled:opacity-40"
        disabled = {currentIndex === cards.length - 1}
        onClick={() => {
          setCurrentIndex(currentIndex + 1); setIsFlipped(false)
        }}
      >
        Siguiente
      </button>
    </div>
  </div>
  )
}

export default App