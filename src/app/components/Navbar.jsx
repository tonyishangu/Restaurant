import React from 'react'

const Navbar = () => {
  return (
    <nav className="w-full h-20 bg-yellow-800 flex items-center justify-evenly">
        <div>
            <ul className='flex gap-10 text-white font-bold cursor-pointer '>
                <li className='hover:text-yellow-300'>Home</li>
                <li className='hover:text-yellow-300'>Our Place</li>
                <li className='hover:text-yellow-300'>Menu</li>
                <li className='hover:text-yellow-300'>Order Online</li>
                <li className='hover:text-yellow-300'>Reservations</li>
                <li className='hover:text-yellow-300'>Contact Us</li>
            </ul>
        </div>
        <div className='flex gap-5'>
            <button>Log In</button>
            Cart
        </div>
    </nav>
  )
}

export default Navbar