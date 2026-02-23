import React, { useState } from 'react'

export default function Disp() {
    const [name,setname]=useState("")
    const Displ =()=>setname(name)
  return (
    <>
     <div>Display in input</div>
     <h1>{name}</h1>
     <input type="text" value={name} onChange={(e)=> setname(e.target.value)}></input>
     <button onClick={Displ}>Enter</button>
    </>
  )
}
