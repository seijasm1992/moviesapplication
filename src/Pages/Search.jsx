import React from 'react'
import Cards from '../Component/Cards'
import Loading from '../Component/Loading'
import Error from '../Component/Error'
import EmptyState from '../Component/EmptyState'
import { useData } from '../Context/DataContext'

const Search = () => {
    const { filteredData, loading, error, searchQuery } = useData()

    if (loading) {
        return <Loading />
    }

    if (error) {
        return <Error message={error} />
    }

    if (!searchQuery) {
        return (
            <div className='p-4 md:px-8'>
                <h2 className='text-2xl font-light text-white mb-4'>Search</h2>
                <EmptyState message="Start typing to search for movies or TV series." />
            </div>
        )
    }

    return (
        <div className='p-4 md:px-8'>
            <h2 className='text-2xl font-light text-white mb-4'>
                Search Results for "{searchQuery}"
            </h2>
            {filteredData.length === 0 ? (
                <EmptyState message={`No results found for "${searchQuery}"`} />
            ) : (
                <Cards data={filteredData} />
            )}
        </div>
    )
}

export default Search
