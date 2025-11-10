import React from 'react'
import Cards from '../Component/Cards'
import Loading from '../Component/Loading'
import Error from '../Component/Error'
import { useData } from '../Context/DataContext'

const BookedMark = () => {
    const { arrayOfBookmark, loading, error, searchQuery, filteredData, arrayOfSeriesBookmark } = useData()

    if (loading) {
        return <Loading />
    }

    if (error) {
        return <Error message={error} />
    }

    const dataToShow = searchQuery 
        ? filteredData.filter(item => item.isBookmarked)
        : arrayOfBookmark

    return (
        <div className='p-4 md:px-8'>
            <h2 className='text-2xl font-light text-white mb-4'>
                {searchQuery ? `Search Results for "${searchQuery}"` : 'Bookmarked Movies'}
            </h2>
            <Cards data={dataToShow} />
            <h2 className='text-2xl font-light text-white mb-4 mt-8'>Bookmarked Series</h2>
            <Cards data={arrayOfSeriesBookmark} />
        </div>
    )
}

export default BookedMark