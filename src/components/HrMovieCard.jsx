import React from 'react'

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/original/";

function HrMovieCard({ movie }) {

  if (!movie) {
    return null;
  }

  return (

    <div
      className="movie-card"
      style={{
        flex: "0 0 auto"
      }}
    >

      <img
        src={
          movie?.backdrop_path
            ? IMAGE_BASE_URL + movie.backdrop_path
            : movie?.poster_path
            ? IMAGE_BASE_URL + movie.poster_path
            : "https://via.placeholder.com/300x200"
        }

        alt={movie?.title || "movie"}

        className="movie-image"

        style={{
          width: "300px",
          height: "170px",
          objectFit: "cover",
          borderRadius: "10px"
        }}
      />
      <h2>{movie.title}</h2>

    </div>

  )
}

export default HrMovieCard