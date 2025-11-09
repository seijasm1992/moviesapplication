import React from 'react';
import { useData } from '../Context/DataContext';
import Cards from './Cards';

const Recommend = () => {
    const { arrayOfRecommend } = useData();

    return (
        <div className='p-4 md:px-8'>
            <h2 className='text-2xl font-light text-white mb-4'>Recommended for you</h2>
            <Cards data={arrayOfRecommend} />
        </div>
    );
};

export default Recommend
