import './App.css'
import Die from "./components/Die"

import {useState} from 'react'

function App() {
  
  const [dice, setDice] = useState(generateAllNewDice(10))

  function generateAllNewDice(amount) {
    return Array.from({ length: amount }, () =>
      Math.ceil(Math.random() * 6)
    );
  }

  function rollDice() {
    setDice(generateAllNewDice(10))
  }
  
  const diceElements = dice.map((number, index) => <Die number={number} key={index} ></Die>)

  return (
    <main>
      <div className="dice-wrapper">
        
        {diceElements}
        
      </div>
      <button className="roll-button" onClick={rollDice}>Roll</button>
    </main>
  )
}

export default App
