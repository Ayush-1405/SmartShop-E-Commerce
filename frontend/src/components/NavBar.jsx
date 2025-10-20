import React from 'react'
import { navLinks } from '../constants'

const Home = () => {
  return (
    <nav className='flex px-20 py-5 items-center justify-between'>
        <h1 className='text-2xl font-bold'>SmartShop</h1>

        <ul className='flex gap-5 font-semibold'>
            {navLinks.map(({ label }) => (
                <li key={label}>
                    <a href={label}>{label}</a>
                </li>
            ))}
        </ul>

        <div className='flex gap-2'>
            <button className='px-4 py-2 border-2 rounded-full'>Pr</button>
            <button className='px-4 py-2 border-2 rounded-full'>Search</button>
            <button className='px-4 py-2 border-2 rounded-full'>Cart</button>
        </div>
    </nav>
  )
}

export default Home