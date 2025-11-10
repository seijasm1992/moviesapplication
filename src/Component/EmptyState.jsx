import React from 'react'
import PropTypes from 'prop-types'

const EmptyState = ({ message }) => {
    return (
        <div className='flex items-center justify-center min-h-[300px]'>
            <div className='flex flex-col items-center gap-4 max-w-md text-center'>
                <div className='w-16 h-16 bg-gray-700/50 rounded-full flex items-center justify-center'>
                    <svg className='w-8 h-8 text-gray-400' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z' />
                    </svg>
                </div>
                <div>
                    <h3 className='text-white text-xl font-bold mb-2'>No results found</h3>
                    <p className='text-gray-400'>{message || 'There are no items to display.'}</p>
                </div>
            </div>
        </div>
    )
}

EmptyState.propTypes = {
    message: PropTypes.string,
}

export default EmptyState
