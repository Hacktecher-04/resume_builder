import React from 'react'
import NavBtns from './NavBtns'
import Link from 'next/link'
const Nav = () => {
  return (
    <div className='h-20 px-4 w-full flex justify-end items-center gap-4'>
      <Link href='/auth/login'>
        <NavBtns text="Login" className={"text-black bg-white"} />
      </Link>
      <Link href='/auth/register'>
        <NavBtns text="Register" className={"text-black bg-white"} />
      </Link>
    </div>
  )
}

export default Nav