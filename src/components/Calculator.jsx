import { useState } from 'react'
import Input from './Input'
import ResultDisplay from './ResultDisplay'

function Calculator() {
  const SALT = 2.5
  const YEAST = 0.3
  const [dough_balls, setDoughBalls] = useState('1')
  const [weight_target, setWeightTarget] = useState('205')
  const [hyd, setHyd] = useState('62')
  const total_weight = dough_balls * weight_target
  const flour = Math.round(total_weight / (1 + (hyd / 100) + (SALT / 100) + (YEAST / 100)))
  const water = Math.round(flour * (hyd/100))
  const salt = Math.round(flour * SALT/100)
  const yeast = flour * YEAST/100
  return (
    <div className="calculator">
      <Input 
        label="Cantidad de Pizzas" 
        value={dough_balls} 
        onChange={setDoughBalls} 
        placeholder="Type a number..."
      />
      <Input 
        label="Peso objetivo:" 
        value={weight_target} 
        onChange={setWeightTarget} 
        placeholder="Enter multiplier"
      />
      <Input 
        label="Hidratación:" 
        value={hyd} 
        onChange={setHyd} 
        placeholder="Enter multiplier"
      />
      <ResultDisplay 
        title={"oa"} total_weight={weight_target * dough_balls}
        flour = {flour}
        water = {water}
        salt = {salt}
        yeast = {yeast}
      />
    </div>
  )
}

export default Calculator
