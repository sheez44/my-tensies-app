import './App.css'
import Die from "./components/Die"
import { nanoid } from 'nanoid'
import {useState} from 'react'

function App() {
  
  const [dice, setDice] = useState(generateAllNewDice(10))

  function generateAllNewDice(amount) {
    return Array.from({ length: amount }, () =>
      ({ 
        
        value: Math.ceil(Math.random() * 6),
        isHeld: false,
        id: nanoid()
      })
    );
  }

  function rollDice() {
    setDice(generateAllNewDice(10))
    console.log(dice)
  }

  const diceElements = dice.map(dieObj => <Die isHeld={dieObj.isHeld} number={dieObj.value} key={dieObj.id} ></Die>)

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
