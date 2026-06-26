function ResultDisplay({ total_weight, water, flour, salt, yeast }) {
  return (
    <div className="result">
      <h1>Peso Total: <strong>{total_weight}</strong></h1>
      <h2>Harina: {flour}g</h2>
      <h2>Agua: {water}g</h2>
      <h2>Sal: {salt}g</h2>
      <h2>Yeast: {yeast}g</h2>
    </div>
  )
}

export default ResultDisplay
