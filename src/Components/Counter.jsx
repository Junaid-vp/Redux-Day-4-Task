import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

function Counter() {

  const value = useSelector((state)=>{
    return state.counter.counter
  })
  const dispatch = useDispatch()
  return (
    <div>
      <button onClick={()=>{
        dispatch({type:"INCRIMENT"})
      }}>+</button>
      <h4>{value}</h4>
      <button onClick={()=>{
        dispatch({type:"DECREMENT"})
      }}>-</button>
    </div>
  )
}

export default Counter
