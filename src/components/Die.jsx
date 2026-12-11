import "./die.css"

export default function Die({ number, isHeld, hold }) {
    return (
        <button className={`die-button ${isHeld ? "held" : ""}`} onClick={hold}>
            {number}
        </button>
    )
}