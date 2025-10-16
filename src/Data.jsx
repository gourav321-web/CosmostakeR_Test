import React from 'react'

const Data = ({Color}) => {
  return (
    <div>
      <h1 className={!Color?"":"btn"}>DATA</h1>
    </div>
  )
}

export default Data;
