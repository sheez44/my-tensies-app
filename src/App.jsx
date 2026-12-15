import './App.css'
import Die from "./components/Die"
import { nanoid } from 'nanoid'
import {useState, useEffect} from 'react'
import { useWindowSize } from 'react-use'
import Confetti from 'react-confetti'
import { useStopwatch } from 'react-timer-hook';


function App() {
  
  const [dice, setDice] = useState(() => generateAllNewDice(10))
  const [isStarted, setIsStarted] = useState(false)
  const [totalMoves, setTotalMoves] = useState(1)

  const gameWon = dice.every(die => die.isHeld && die.value === dice[0].value)
  const { width, height } = useWindowSize()
  
    const {
      seconds,
      minutes,
      isRunning,
      start,
      pause,
      reset,
    } = useStopwatch({ autoStart: false, interval: 20 })
  


  function generateAllNewDice(amount) {

      return Array.from({ length: amount }, () => ({
        value: Math.ceil(Math.random() * 6),
        isHeld: false,
        id: nanoid()
    }))
  }

  function rollDice() {
    setTotalMoves(prevTotalMoves => prevTotalMoves + 1)
    setDice(prevDice => (prevDice.map(die => !die.isHeld ? ({...die, value:  Math.ceil(Math.random() * 6)}) : die)))
  }

  useEffect(() => {

    gameWon ? pause() : null
  }, [gameWon, pause])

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

  function startGame() {
    setDice(generateAllNewDice(10))
    reset()
    setTotalMoves(1)
    setIsStarted(true)
  }

  useEffect(() => {
    if (isStarted && !gameWon) {
        start()
    }
  }, [isStarted, start])

  const diceElements = dice.map(dieObj => <Die isHeld={dieObj.isHeld} number={dieObj.value} key={dieObj.id} hold={() => hold(dieObj.id)}></Die>)

  return (
    <main>
        <h1 className="title">Tenzies</h1>
        <p className="instructions">
            Roll until all dice are the same. Click each die to freeze it at its current value between rolls.
        </p>

        {isStarted ? (
            <>  <div className="game-progress-wrapper">
                  <span style={gameWon ? { fontWeight: 'bold', fontSize: '1.3rem' } : undefined}>Total moves: {totalMoves}</span>
                  <span style={gameWon ? { fontWeight: 'bold', fontSize: '2rem' } : undefined}>
                    {minutes}:{String(seconds).padStart(2, '0')}
                  </span>
                  
               </div>
                
                <div className="dice-wrapper">
                    {diceElements}
                </div>

                <button
                  className="roll-button"
                  onClick={gameWon ? startGame : rollDice}
                >
                  {gameWon ? 'New Game' : 'Roll'}
                </button>
            </>
        ) : (
            <button className="roll-button" onClick={startGame}>
                Start game
            </button>
        )}
  
        {gameWon && (
            <Confetti width={width} height={height} />
        )}
    </main>

  )
}

export default App
