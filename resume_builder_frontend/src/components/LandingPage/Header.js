import React from 'react'

const Header = ({ text, className }) => {
  return (
         <h2 className={"md:text-6xl text-4xl font-bold "+ className}>
           {text}
        </h2>
  )
}

export default Header