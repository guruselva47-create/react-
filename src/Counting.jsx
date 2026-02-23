import React, { useState } from 'react'

export default function Counting() {
  const [count, Setcount]= useState(0)
  const increment =()=>Setcount(count+1);
  const decrement =()=>Setcount(count-1);
  const reset =()=>Setcount(0);
  return (
    <>
    <h2><center>counter</center></h2>
    <h1>{count}</h1>
    <button onClick={increment}>+</button>
    <button onClick={decrement}>-</button>
    <button onDoubleClick={reset}>reset</button>
    </>
  )
}
