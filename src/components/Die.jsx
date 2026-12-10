import "./die.css"

export default function Die({number}) {
    return (
        <button className="die-button">
            {number}
        </button>
    )
}