import React from 'react'
import { navItems } from '../Context/DataContext'
import { NavLink, useLocation } from 'react-router-dom'

const NavItems = () => {
    const location = useLocation()
    
    return (
        <ul className='flex gap-4 sm:gap-6 md:gap-8 lg:gap-10 xl:flex-col xl:gap-8'>
            {navItems.map((item) => {
                const isActive = location.pathname === item.href
                return (
                    <li key={item.id}>
                        <NavLink to={item.href}>
                            <img 
                                src={item.icon} 
                                alt={item.label} 
                                className={`w-6 h-6 transition-all duration-300 ${
                                    isActive
                                        ? "filter brightness-0 invert" 
                                        : "filter opacity-60 brightness-100 hover:opacity-100" 
                                }`} 
                            />
                        </NavLink>
                    </li>
                )
            })}
        </ul>
    )
}

export default NavItems
