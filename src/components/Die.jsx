import "./die.css"

export default function Die({ number, isHeld }) {
    console.log(isHeld,number)
    return (
        <button className={`die-button ${isHeld ? "held" : ""}`}>
            {number}
        </button>
    )
}