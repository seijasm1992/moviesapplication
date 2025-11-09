import React from 'react'
import Cards from '../Component/Cards'
import { useData } from '../Context/DataContext'
const Movies = () => {
    const { arrayOfMovies } = useData()
    console.log('arrayOfMovies:', arrayOfMovies);
    

    if (!arrayOfMovies) {
        return null
    }
    return (
        <div className='p-4 md:px-8'>
            <h2 className='text-2xl font-light text-white mb-4'>Movies</h2>
            <Cards data={arrayOfMovies} />
        </div>
    )
}
export default Movies
