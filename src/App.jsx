import { useState } from 'react'
import './App.css'
import './index.css'

import Header from './components/Header'
import Slider from './components/Slider'
import ProductionHouse from './components/ProductionHouse'
import GenreMovieList from './components/GenreMovieList'
import MovieList from './components/MovieList'
import MovieCard from './components/MovieCard'
import HrMovieCard from './components/HrMovieCard'

function App() {

  return (
    <div>

      <Header />
      <Slider />
      <ProductionHouse />
      <GenreMovieList />
      <MovieList genreId={28} />
      <MovieCard />
      <HrMovieCard />

    </div>
  )
}

export default App