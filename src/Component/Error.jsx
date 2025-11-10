import React from 'react'
import PropTypes from 'prop-types'

const Error = ({ message }) => {
    return (
        <div className='flex items-center justify-center min-h-[400px]'>
            <div className='flex flex-col items-center gap-4 max-w-md text-center'>
                <div className='w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center'>
                    <svg className='w-8 h-8 text-red-500' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z' />
                    </svg>
                </div>
                <div>
                    <h3 className='text-white text-xl font-bold mb-2'>Oops! Something went wrong</h3>
                    <p className='text-gray-400'>{message || 'An error occurred while loading the data.'}</p>
                </div>
                <button 
                    onClick={() => window.location.reload()} 
                    className='mt-4 px-6 py-2 bg-white text-black rounded-md hover:bg-gray-200 transition-colors'
                >
                    Retry
                </button>
            </div>
        </div>
    )
}

Error.propTypes = {
    message: PropTypes.string,
}

export default Error
