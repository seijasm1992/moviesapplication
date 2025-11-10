import React from 'react'
import Cards from '../Component/Cards'
import Loading from '../Component/Loading'
import Error from '../Component/Error'
import { useData } from '../Context/DataContext'

const Series = () => {
    const { arrayOfSeries, loading, error, searchQuery, filteredData } = useData()

    if (loading) {
        return <Loading />
    }

    if (error) {
        return <Error message={error} />
    }

    const dataToShow = searchQuery 
        ? filteredData.filter(item => item.category === 'TV Series')
        : arrayOfSeries

    return (
        <div className='p-4 md:px-8'>
            <h2 className='text-2xl font-light text-white mb-4'>
                {searchQuery ? `Search Results for "${searchQuery}"` : 'TV Series'}
            </h2>
            <Cards data={dataToShow} />
        </div>
    )
}
export default Series
