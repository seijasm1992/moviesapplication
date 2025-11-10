import React from 'react'
import NavItems from './NavItems'
function NavBar() {
    return (
        <div className='flex items-center justify-between xl:flex-col xl:h-full xl:justify-start xl:gap-16'>
            <div className='ml-4 xl:ml-0'>
                <img src="/assets/logo.svg" alt="" className='w-8 h-8' />
            </div>
            <div className='xl:flex-1 xl:flex xl:items-center'>
                <NavItems />
            </div>
            <div className='mr-4 xl:mr-0'>
                <img src="/assets/image-avatar.png" alt="" className='w-10 h-10 border-2 border-white rounded-full' />
            </div>
        </div>
    )
}

export default NavBar
