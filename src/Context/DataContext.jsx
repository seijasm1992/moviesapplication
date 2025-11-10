import React, { useState, createContext, useContext, useEffect } from 'react';
import PropTypes from 'prop-types';

export const navItems = [
  {
    id: 'home',
    label: 'Inicio',
    href: '/',
    icon: '/assets/icon-nav-home.svg'
  },
  {
    id: 'movies',
    label: 'Películas',
    href: '/movies',
    icon: '/assets/icon-nav-movies.svg'
  },
  {
    id: 'tv-series',
    label: 'Series',
    href: '/tv-series',
    icon: '/assets/icon-nav-tv-series.svg'
  },
  {
    id: 'bookmark',
    label: 'Favoritos',
    href: '/bookmark',
    icon: '/assets/icon-nav-bookmark.svg'
  }
];

const DataContext = createContext();

export function DataContextProvider({ children }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/assets/data.json");
        if (!response.ok) {
          throw new Error("Error al obtener los datos");
        }
        const fetchedData = await response.json();
        setData(fetchedData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);
  const arrayOfTrending=data.filter((item)=>item.isTrending)
const arrayOfRecommend=data.filter((item)=>!item.isTrending && !item.isBookmarked)
const arrayOfBookmark=data.filter((item)=>item.isBookmarked)
const arrayOfMovies=data.filter((item)=>item.category==='Movie')
const arrayOfSeries=data.filter((item)=>item.category==='TV Series')
const arrayOfMoviesBookmark=data.filter((item)=>item.category==='Movie' && item.isBookmarked)
const arrayOfSeriesBookmark=data.filter((item)=>item.category==='TV Series' && item.isBookmarked)
const filteredData = data.filter((item) => item.title.toLowerCase().includes(searchQuery.toLowerCase()));

function handleBookmarkToggle(id) {
    setData((prevData) => {
      return prevData.map((item) => {
        if (item.id === id) {
          return {
            ...item,
            isBookmarked: !item.isBookmarked,
          };
        }
        return item;
      });
    });
  }



const value = {
    handleBookmarkToggle,
    navItems,
    data,
    loading,
    error,
    arrayOfTrending,
    arrayOfRecommend,
    arrayOfBookmark,
    arrayOfMovies,
    arrayOfSeries,
    arrayOfMoviesBookmark,
    arrayOfSeriesBookmark,
    filteredData,
    searchQuery,
    setSearchQuery
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
}

DataContextProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataContextProvider');
  }
  return context;
}
