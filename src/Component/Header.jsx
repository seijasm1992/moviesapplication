import React from 'react'
import NavBar from './NavBar'
import { navItems } from '../Context/DataContext'

function Header() {
    return ( <div className='bg-[#161D2F] w-full py-4'>
            <NavBar />
        </div>
    )
}

export default Header
