import React from 'react';

const Button = ({colorChange}) => {
  return (
    <div>
      <button onClick={colorChange}>click me</button>
    </div>
  )
}

export default Button;
