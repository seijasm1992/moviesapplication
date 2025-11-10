import React from 'react'
import Trending from '../Component/Trending'
import Recommend from '../Component/Recommend'
import Booked from '../Component/Booked'
import Loading from '../Component/Loading'
import Error from '../Component/Error'
import Cards from '../Component/Cards'
import { useData } from '../Context/DataContext'

const Home = () => {
    const { loading, error, searchQuery, filteredData } = useData()
    
    if (loading) {
        return <Loading />
    }

    if (error) {
        return <Error message={error} />
    }

    if (searchQuery) {
        return (
            <div className='p-4 md:px-8'>
                <h2 className='text-2xl font-light text-white mb-4'>
                    Found {filteredData.length} results for &quot;{searchQuery}&quot;
                </h2>
                <Cards data={filteredData} />
            </div>
        )
    }

    return (
        <div>
          <Trending />
          <Recommend />
          <Booked />
        </div>
    );
}

export default Home
