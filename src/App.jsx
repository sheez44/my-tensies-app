import './App.css'
import Die from "./components/Die"
import { nanoid } from 'nanoid'
import {useState} from 'react'
import { useWindowSize } from 'react-use'
import Confetti from 'react-confetti'

function App() {
  
  const [dice, setDice] = useState(() => generateAllNewDice(10))

  const gameWon = dice.every(die => die.isHeld && die.value === dice[0].value)
  const { width, height } = useWindowSize()

  function generateAllNewDice(amount) {

      return Array.from({ length: amount }, () => ({
        value: Math.ceil(Math.random() * 6),
        isHeld: false,
        id: nanoid()
    }))
  }

  function rollDice() {    
    setDice(prevDice => (prevDice.map(die => !die.isHeld ? ({...die, value:  Math.ceil(Math.random() * 6)}) : die)))
  }

  function hold(id) {

    setDice(prevDie => {
      return prevDie.map(die => {
      
        if(die.id === id) {
          return {
            ...die,
            isHeld: !die.isHeld
          }
        } 
        return die
      })
    })
    
  }

  const diceElements = dice.map(dieObj => <Die isHeld={dieObj.isHeld} number={dieObj.value} key={dieObj.id} hold={() => hold(dieObj.id)}></Die>)

  return (
    <main>
      <h1 className="title">Tenzies</h1>
      <p className="instructions">Roll until all dice are the same. Click each die to freeze it at its current value between rolls.</p>
      <div className="dice-wrapper">
        
        {diceElements}
        
      </div>
      <button className="roll-button" onClick={rollDice}>{gameWon ? 'New Game' : 'Roll'}</button>
      {gameWon &&<Confetti
      width={width}
      height={height}
    />}
    </main>
  )
}

export default App
