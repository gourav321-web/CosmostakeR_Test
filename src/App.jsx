import React, { useState } from 'react'
import Button from './Button';
import Data from './Data';
import './App.css';

const App = () => {
  const [Color , setColor] = useState(false);

  const colorChange = ()=>{
    setColor(!Color);
    console.log("clicked")
  }
  return (
    <div>
      <Button colorChange={colorChange}/>
      <Data Color={Color}/>
    </div>
  )
}

export default App
