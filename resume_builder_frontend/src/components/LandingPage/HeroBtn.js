import React from 'react'

const HeroBtn = ({text, className}) => {
  return (
    <button className={`px-6 py-3 rounded-md cursor-pointer  font-semibold transition duration-300 ease-in-out hover:scale-105 hover:bg-opacity-80 ${className}`}>
        {text}
    </button>
  )
}

export default HeroBtn