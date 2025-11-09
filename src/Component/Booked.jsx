import React from 'react'
import { useData } from '../Context/DataContext'
import Cards from './Cards'
const Booked = () => {
    const { arrayOfBookmark } = useData();

    return (
        <div className='p-4 md:px-8'>
            <h2 className='text-2xl font-light text-white mb-4'>Bookmarked Movies</h2>
            <Cards data={arrayOfBookmark} />
        </div>
    );
}

export default Booked
