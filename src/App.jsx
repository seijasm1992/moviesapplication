import React from 'react'
import { BrowserRouter } from 'react-router-dom'
import { DataContextProvider } from './Context/DataContext'
import {Routes,Route} from 'react-router-dom'
import Header from './Component/Header'
import Form from './Component/Form'
import Home from './Pages/Home'
import Movies from './Pages/Movies'
import Series from './Pages/Series'
import BookedMark from './Pages/BookedMark'
function App() {

  return (

    <BrowserRouter>
      <div className='min-h-screen bg-[#10141F] font-outfit md:p-6'>
        <DataContextProvider>
          <div className='xl:flex xl:gap-6'>
            <Header />
            <div className='xl:flex-1'>
              <Form />
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/movies" element={<Movies />} />
                <Route path="/tv-series" element={<Series />} />
                <Route path="/bookmark" element={<BookedMark />} />
              </Routes>
            </div>
          </div>
        </DataContextProvider>
      </div>
    </BrowserRouter>
  )
}

export default App
