import React, { useCallback, useEffect, useState } from 'react'

export default function Increment() {
    const [count, setCount] = useState(0);
    const increment = useCallback(() => {
        setCount(prevCount => prevCount+1);
    },[])
    const decrement = useCallback(() => {
        setCount(prevCount => prevCount - 1);
    },[])
    const reset = useCallback(() => {
        setCount(0);
    },[])
    useEffect(() => {
        console.log("render");
        
    },[increment,decrement,reset])
  return (
    <div>
      {count}
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
      <button onClick={reset}>Reset</button>
    </div>
  )
}
