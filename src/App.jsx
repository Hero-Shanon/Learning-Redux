import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, incrementByAmount } from './features/counterSlice'

const App = () => {
  const [num, setnum] = useState(5) 
  const dispatch = useDispatch()
  const count = useSelector((state)=> state.counter.value)
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={()=> {
        dispatch(increment())

      }}>Increment</button>
      <button onClick={()=> {
        dispatch(decrement())
        
      }}>Decrement</button>

      <input type='number'  onChange={(e)=>{
        console.log(e.target.value)
      }}></input>

      <button onClick={()=> {
        dispatch(incrementByAmount(10))
        
      }}>IncrementByAmount</button>
    </div>
  )
}
export default App
