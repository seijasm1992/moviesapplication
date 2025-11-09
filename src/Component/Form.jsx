import React from 'react'

const Form = () => {
    return (
        <form className='flex items-center gap-4 p-4 md:px-8'>
            <img src="/assets/icon-search.svg" alt="" className='w-6 h-6' />
            <input 
                type="text" 
                placeholder="Search for movies or TV series" 
                className='w-full bg-transparent text-white placeholder:text-gray-500 focus:outline-none border-b-2 border-transparent focus:border-gray-500 transition-colors duration-300 pb-2 pl-10'
            />
        </form>
    )
}

export default Form