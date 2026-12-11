import "./die.css"

export default function Die({number}) {
    console.log(number)
    return (
        <button className="die-button">
            {number}
        </button>
    )
}