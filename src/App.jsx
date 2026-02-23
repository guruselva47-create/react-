import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Formula from './Formula.jsx'
import Name from './Name.jsx'
import Detalis from './Detalis.jsx'
import Home from './Home.jsx'
import Booleand from './Booleand.jsx'
import Country from './Country.jsx'
import Disp from './Disp.jsx'
import Tooglenutton from './Tooglenutton.jsx'
import Counting from './Counting.jsx'
import Crud from './Crud.jsx'
 function App() {
  const detalis={name:"selva", age:"22",mob:"7010215382"}
  const boolean=true
  
  return(
   <>
   <Disp/>
  <Tooglenutton/>
  <Counting/>
  <Crud/>
   </>
  )
}

export default App;
