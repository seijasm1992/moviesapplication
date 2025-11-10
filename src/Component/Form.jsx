import React, { useState } from 'react'
import { useData } from '../Context/DataContext'

const Form = () => {
    const { setSearchQuery } = useData()
    const [inputValue, setInputValue] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
    }

    const handleChange = (e) => {
        const value = e.target.value
        setInputValue(value)
        setSearchQuery(value)
    }

    const handleClear = () => {
        setInputValue('')
        setSearchQuery('')
    }

    return (
        <form onSubmit={handleSubmit} className='flex items-center gap-4 p-4 md:px-8 relative'>
            <img src="/assets/icon-search.svg" alt="" className='w-6 h-6' />
            <input  
                type="text"
                value={inputValue}
                placeholder="Search for movies or TV series" 
                className='w-full bg-transparent text-white placeholder:text-gray-500 focus:outline-none border-b-2 border-transparent focus:border-gray-500 transition-colors duration-300 pb-2 pl-10'
                onChange={handleChange}
                />
            {inputValue && (
                <button 
                    type="button"
                    onClick={handleClear}
                    className='text-gray-400 hover:text-white transition-colors'
                >
                    ✕
                </button>
            )}
        </form>
    )
}

export default Form