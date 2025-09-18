import React from 'react'
import MovieCard from './MovieCard'

const MovieRow = ({ title, movies }) => {
  return (
    <div className='movie-row mb-10'>
      <h1>{title}</h1>
      <div className="flex flex-wrap overflow-x-auto scrollbar-hide px-2 sm:px-4">
        {movies.map((movie) => (
          <MovieCard key={movie.trackId} movie={movie} />
        ))}
      </div>
    </div>
  )
}

export default MovieRow
