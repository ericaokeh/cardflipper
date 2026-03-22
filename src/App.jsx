import { useState } from 'react'
import './App.css'

function App() {
  const cards =  [
  { name: "Red", descriptor: "bold, energetic, and attention-grabbing" },
  { name: "Blue", descriptor: "calm, trustworthy, and stable" },
  { name: "Green", descriptor: "fresh, natural, and balanced" },
  { name: "Yellow", descriptor: "bright, cheerful, and optimistic" },
  { name: "Purple", descriptor: "creative, rich, and imaginative" },
  { name: "Orange", descriptor: "playful, warm, and friendly" },
  { name: "Pink", descriptor: "soft, caring, and gentle" },
  { name: "Black", descriptor: "strong, elegant, and dramatic" },
  { name: "White", descriptor: "clean, simple, and minimal" },
  { name: "Gray", descriptor: "neutral, practical, and calm" }
];
  const count = cards.length
  const [cardIndex, setCardIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)

  const handleFlip = () => setFlipped((prev) => !prev)

  const handleNext = () => {
    let nextIndex = Math.floor(Math.random() * cards.length)

    if (cards.length > 1) {
      while (nextIndex === cardIndex) {
        nextIndex = Math.floor(Math.random() * cards.length)
      }
    }

    setCardIndex(nextIndex)
    setFlipped(false) 
}






  return (
    <main className = "app"> 
       
          <header className = "header">
           <h1>  The color checker</h1>
           <h2> Let's check some colors!</h2>
          <h3> Number of cards {count} </h3>
          </header>

          <button className = "card" onClick={handleFlip}>
         {flipped ? cards[cardIndex].descriptor : cards[cardIndex].name}
          </button>

          <button className = "next" onClick={handleNext}>
            Next Card
          </button>


    </main>

  )
}

export default App
