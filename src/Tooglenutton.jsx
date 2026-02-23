import {useState} from 'react'

export default function Tooglenutton() {
    const [ispassword, setIspassword] =useState(true)
    const togglepassword =() =>{
        setIspassword(!ispassword);
    };
  return (
    <div style={{padding: "200px"}}>
        <input
        type={ispassword ? "password" :"text"}
        placeholder="Enter password"
        style={{padding: "spx",marginleft: "10px"}}
        />
        <button onClick={togglepassword}>
            {ispassword ?"show" :"Hide"}
            </button>
    </div>
  );
}
