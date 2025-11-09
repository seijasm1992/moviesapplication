    import React from 'react'
    import Cards from '../Component/Cards'
    import { useData } from '../Context/DataContext'
    const BookedMark = () => {
        const { arrayOfBookmark } = useData()
        return (
            <div>
                <h2>BookedMark</h2>
                <Cards data={arrayOfBookmark} />
            </div>
        )
    }
    
    export default BookedMark