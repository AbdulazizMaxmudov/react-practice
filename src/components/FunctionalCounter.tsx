import { useState } from "react"

interface FuntionalCompProps {
    initialValue: number
}
const FunctionalCounter:  React.FC<FuntionalCompProps> =  ({ initialValue })=> {

    const [count , setCount] = useState<number>(initialValue)

    const increment = ():void =>{
        setCount(count+1)
    }
    const decrement = ():void =>{
        setCount(count -1)
    }
return (
    <div>
      <h2>Functional Counter</h2>
      <p>Count: {count}</p>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
    </div>
)
}
export default FunctionalCounter