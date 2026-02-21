import React from 'react'

const NavBtns = ({text, className}) => {
  return (
    <button className={`px-4 py-2 rounded-md cursor-pointer hover:scale-105 hover:bg-opacity-80 ${className}`}>
        {text}
    </button>
  )
}

export default NavBtns