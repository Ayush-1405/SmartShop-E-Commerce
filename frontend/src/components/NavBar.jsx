import React from 'react'
import { navLinks } from '../constants'
import { Search, ShoppingCart } from 'lucide-react'

const NavBar = () => {
  return (
    <nav className='flex px-20 py-5 items-center justify-between'>
        <h1 className='text-3xl poppins-bold hover:scale-110'>SmartShop</h1>

        <ul className='flex gap-5 poppins-semibold'>
            {navLinks.map(({ label }) => (
                <li key={label} className='hover:scale-110'>
                    <a href={label}>{label}</a>
                </li>
            ))}
        </ul>

        <div className='flex gap-2 poppins-medium'>
            <button className='p-2 border-2 rounded-full cursor-pointer hover:scale-110'>Pro</button>
            <button className='p-2 border-2 rounded-full cursor-pointer hover:scale-110'><Search /></button>
            <button className='p-2 border-2 rounded-full cursor-pointer hover:scale-110'><ShoppingCart /></button>
        </div>
    </nav>
  )
}

export default NavBar