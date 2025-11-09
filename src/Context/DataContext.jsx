import React, { useState, createContext, useContext, useEffect } from 'react';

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
  const value = {
    navItems,
    data,
    loading,
    error,
    arrayOfTrending,
    arrayOfRecommend,
    arrayOfBookmark,
    arrayOfMovies,
    arrayOfSeries  
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataContextProvider');
  }
  return context;
}
