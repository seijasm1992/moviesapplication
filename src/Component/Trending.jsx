import React from 'react'
import { useData } from '../Context/DataContext'

const Trending = () => {
    const { arrayOfTrending, handleBookmarkToggle } = useData()
    if (!arrayOfTrending) {
        return null
    }
    return (
        <div className='p-4 md:px-8'>
            <h2 className='text-2xl font-light text-white mb-4'>Trending</h2>
            <div className='flex flex-nowrap overflow-x-auto gap-4'>
                {arrayOfTrending.map((item) => (
                    <div
                        key={item.id}
                        className={`relative rounded-lg overflow-hidden flex-shrink-0 ${arrayOfTrending.indexOf(item) === 0 ? 'w-[70vw] md:w-[470px]' : 'w-[40vw] md:w-[240px]'} h-[140px] md:h-[230px]`}>
                        <img
                            src={item.thumbnail.trending.large.substring(1)}
                            alt={item.title}
                            className='w-full h-full object-cover'
                        />  
                        <button className='absolute top-4 right-4 bg-black/40 p-3 rounded-full cursor-pointer' onClick={() => handleBookmarkToggle(item.id)}>
                            <img src={item.isBookmarked ? '/assets/icon-bookmark-full.svg' : '/assets/icon-bookmark-empty.svg'} alt="Bookmark" />
                        </button>
                        <div className='absolute top-[100px] right-12'>
                            <span className='text-white bg-black/30  px-4 py-2 rounded-[20px] text-sm font-semibold tracking-wider'>{item.rating}</span>
                        </div>
                        <div className='absolute bottom-0 left-0 p-4 bg-gradient-to-t from-black/80 to-transparent w-full'>
                            <div className='flex items-center gap-4 text-gray-300 text-sm'>
                                <span>{item.year}</span>
                                <div className='flex items-center gap-2'>
                                    <img src="/assets/icon-category-movie.svg" alt="" className='w-3 h-3' />
                                    <span>{item.category}</span>
                                </div>
                            </div>
                            <h2 className='text-lg font-bold text-white mt-1'>{item.title}</h2>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Trending
