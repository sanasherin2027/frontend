import React from 'react'
import { useState } from 'react'

const Counter = () => {
    const [Count,setCount]= useState(0)

function handleclick(){
   setCount(Count+1)

}
function handleClick(){
    setCount(Count-1)
}



  return (
    <div>
      <p>Count:{Count}</p>
      <button onClick={handleclick}>increment</button>
      <button onClick={handleClick}>decrement</button>
    </div>
  )
}

export default Counter
