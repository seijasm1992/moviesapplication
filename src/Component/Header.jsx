import React from 'react'
import NavBar from './NavBar'
import { navItems } from '../Context/DataContext'

function Header() {
    return ( 
        <div className='bg-[#161D2F] py-4 md:rounded-lg xl:w-24 xl:h-[calc(100vh-3rem)] xl:sticky xl:top-6 xl:py-8'>
            <NavBar />
        </div>
    )
}

export default Header
