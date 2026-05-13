import React from 'react'

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/original/";

function MovieCard({ movie }) {

  if (!movie || !movie.poster_path) {
    return null; // or fallback UI
  }

  return (
    <div style={{ flex: "0 0 auto", gap: "15px" }} className="movie-card">
      <img
        src={IMAGE_BASE_URL + movie.poster_path}
        alt={movie.title}
        className="movie-image"
        style={{
          width: "180px",
          height: "180px",
          objectFit: "cover",
          borderRadius: "10px"
        }}
      />
    </div>
  )
}

export default MovieCard