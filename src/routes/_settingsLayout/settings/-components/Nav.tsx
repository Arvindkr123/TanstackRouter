import { Link } from '@tanstack/react-router'
import React from 'react'

const Nav = () => {
  return (
    <div className="p-2 flex gap-2">
      <Link to={"/settings"} activeOptions={{exact:true}} className='[&.active]:font-bold text-xl'>General</Link>
      <Link to={"/settings/profile"} className='[&.active]:font-bold text-xl'>Profile</Link>
      <Link to={"/settings/payment"} className='[&.active]:font-bold text-xl'>Payment</Link>
    </div>
  )
}

export default Nav