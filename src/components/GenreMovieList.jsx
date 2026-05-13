import React from 'react'
import GenresList from '../Constants/GenresList'
import MovieList from './MovieList'

function GenreMovieList() {

  console.log(GenresList);

  return (

    <div
      style={{
        color: "white",
        background: "black",
        padding: "20px"
      }}
    >

      {GenresList?.genere?.map((item, index) => (

        index <= 4 && (

          <div key={item.id}>

            <h2>{item.name}</h2>

            <MovieList
              genreId={item.id}
              index={index}
            />

          </div>

        )

      ))}

    </div>
  )
}

export default GenreMovieList