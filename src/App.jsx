import './App.css'
import Die from "./components/Die"

import {useState} from 'react'

function App() {
  
  const [dice, setdice] = useState(generateAllNewDice(10))

  function generateAllNewDice(amount) {
    return Array.from({ length: amount }, () =>
      Math.ceil(Math.random() * 6)
    );
  }

  const diceElements = dice.map((number, index) => <Die number={number} key={index} ></Die>)

  return (
    <main>
      <div className="dice-wrapper">
        
        {diceElements}
        
      </div>
    </main>
  )
}

export default App
