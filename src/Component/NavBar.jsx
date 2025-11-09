import React from 'react'
import NavItems from './NavItems'
function NavBar() {
    return (
        <div className='flex items-center justify-between'>
            <div className='ml-4'>
                <img src="/assets/logo.svg" alt="" />
            </div>
            <div>
                <NavItems />
            </div>
            <div className='mr-4'>
                <img src="/assets/image-avatar.png" alt="" className='w-12 h-12' />
            </div>
        </div>
    )
}

export default NavBar
