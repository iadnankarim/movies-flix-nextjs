import React from 'react'
import MovieRow from './MovieRow'

const MoviesPage = ({ movies }) => {
  return (
    <div className='bg-black min-h-screen'>
      <main className='p-8'>
        {movies.map((movie) => (
          <MovieRow
            key={movie.title}
            title={movie.title}
            movies={movie.movies}
          />
        ))}
      </main>
    </div>
  )
}

export default MoviesPage
