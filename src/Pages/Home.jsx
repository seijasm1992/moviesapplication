import React from 'react'
import Trending from '../Component/Trending'
import Recommend from '../Component/Recommend'
import Booked from '../Component/Booked'
const Home = () => {

    return (
        <div>
          <Trending />
          <Recommend />
          <Booked />
        </div>
    );
}

export default Home
