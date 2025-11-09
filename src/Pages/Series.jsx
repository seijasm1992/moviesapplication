import React from 'react'
import Cards from '../Component/Cards'
import { useData } from '../Context/DataContext'
const Series = () => {
    const { arrayOfSeries } = useData()
    

    if (!arrayOfSeries) {
        return null
    }
    return (
        <div className='p-4 md:px-8'>
            <h2 className='text-2xl font-light text-white mb-4'>Series</h2>
            <Cards data={arrayOfSeries} />
        </div>
    )
}
export default Series
