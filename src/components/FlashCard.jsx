function FlashCard(props) {
  return (
    <div className="card-container w-96 h-56 cursor-pointer" onClick={props.onFlip}>
      <div className={`card-inner w-full h-full ${props.isFlipped ? "flipped" : ""}`}>
        <div className="card-front bg-white shadow-lg">
          <p className="text-xl text-center">{props.question}</p>
        </div>
        <div className="card-back bg-blue-500 text-white shadow-lg">
          <p className="text-xl text-center">{props.answer}</p>
        </div>
      </div>
    </div>
  )
}

export default FlashCard