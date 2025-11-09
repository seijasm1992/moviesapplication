   import React from 'react';
import { useViewport } from '../hooks/useViewport';

const Cards = (props) => {
    const { data } = props;
    const { width } = useViewport();

    if (!data || data.length === 0) {
        return null;
    }

    return (
        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-8'>
            {data.map((item) => {
                let imageUrl = '';
                // Usa el thumbnail de 'trending' si existe, si no, el 'regular'
                const thumbnail = item.thumbnail.trending || item.thumbnail.regular;

                if (width < 768) {
                    imageUrl = thumbnail.small;
                } else if (width < 1024) {
                    imageUrl = thumbnail.medium;
                } else {
                    imageUrl = thumbnail.large;
                }

                return (
                    <div key={item.title} className='space-y-2'>
                        <div className='relative rounded-lg overflow-hidden group'>
                            <img
                                src={imageUrl.substring(1)}
                                alt={item.title}
                                className='w-full h-auto object-cover group-hover:scale-105 transition-transform duration-300'
                            />
                            <button className='absolute top-2 right-2 bg-black/50 p-2 rounded-full cursor-pointer'>
                                <img src="/assets/icon-bookmark-empty.svg" alt="Bookmark" />
                            </button>
                            <div className='absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300'>
                                <div className='flex items-center gap-4 bg-white/20 px-6 py-2 rounded-full'>
                                    <img src="/assets/icon-play.svg" alt="Play" />
                                    <span className='text-white font-bold'>Play</span>
                                </div>
                            </div>
                        </div>
                        <div className='text-gray-300 text-xs flex items-center gap-2'>
                            <span>{item.year}</span>
                            <span className='w-1 h-1 bg-gray-400 rounded-full'></span>
                            <div className='flex items-center gap-1.5'>
                                <img src={item.category === 'Movie' ? '/assets/icon-category-movie.svg' : '/assets/icon-category-tv.svg'} alt="" className='w-3 h-3' />
                                <span>{item.category}</span>
                            </div>
                            <span className='w-1 h-1 bg-gray-400 rounded-full'></span>
                            <span>{item.rating}</span>
                        </div>
                        <h2 className='text-base font-bold text-white'>{item.title}</h2>
                    </div>
                );
            })}
        </div>
    );
}

export default Cards;