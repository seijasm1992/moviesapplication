   import React from 'react';
import PropTypes from 'prop-types';
import { useViewport } from '../hooks/useViewport';
import EmptyState from './EmptyState';
import { useData } from '../Context/DataContext';

const Cards = (props) => {
    const { data } = props;
    const { width } = useViewport();
    const { handleBookmarkToggle } = useData();

    if (!data || data.length === 0) {
        return <EmptyState message="No movies or series found in this category." />;
    }

    return (
        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-8'>
            {data.map((item) => {
                const thumbnail = item.thumbnail.trending || item.thumbnail.regular;
                
                let imageUrl;
                if (width < 768) {
                    imageUrl = thumbnail.small || thumbnail.medium || thumbnail.large;
                } else if (width < 1024) {
                    imageUrl = thumbnail.medium || thumbnail.large || thumbnail.small;
                } else {
                    imageUrl = thumbnail.large || thumbnail.medium || thumbnail.small;
                }

                if (!imageUrl) {
                    imageUrl = thumbnail.small || thumbnail.medium || thumbnail.large || '';
                }

                return (
                    <div key={item.id} className='space-y-2'>
                        <div className='relative rounded-lg overflow-hidden group h-[110px] sm:h-[140px] md:h-[174px]'>
                            <img
                                src={imageUrl.startsWith('./') ? imageUrl.substring(1) : imageUrl}
                                alt={item.title}
                                className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-300'
                            />
                            <button className='absolute top-2 right-2 bg-black/50 p-2 rounded-full cursor-pointer'>
                                <img src={item.isBookmarked ? '/assets/icon-bookmark-full.svg' : '/assets/icon-bookmark-empty.svg'} alt="Bookmark" onClick={() => handleBookmarkToggle(item.id)} />
                            </button>
                           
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

Cards.propTypes = {
    data: PropTypes.arrayOf(
        PropTypes.shape({
            title: PropTypes.string.isRequired,
            year: PropTypes.number.isRequired,
            category: PropTypes.string.isRequired,
            rating: PropTypes.string.isRequired,
            thumbnail: PropTypes.shape({
                trending: PropTypes.shape({
                    small: PropTypes.string,
                    large: PropTypes.string,
                }),
                regular: PropTypes.shape({
                    small: PropTypes.string.isRequired,
                    medium: PropTypes.string.isRequired,
                    large: PropTypes.string.isRequired,
                }).isRequired,
            }).isRequired,
            isBookmarked: PropTypes.bool,
            isTrending: PropTypes.bool,
        })
    ).isRequired,
};

export default Cards;