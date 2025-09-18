import React from 'react'
import MoviesPage from './MoviesPage';
MoviesPage

const fetchMovie = async(query)=>{
  const res=await fetch(`https://itunes.apple.com/search?term=${query}&media=movie`);
    const data = await res.json()
    // console.log(data)
  return data.results
}

const Movies = async() => {
    const actionMovies = await fetchMovie("marvel")
    const dcMovies = await fetchMovie("dc")
    const modernMovies = await fetchMovie("modern")
    const comedyMovies = await fetchMovie("comdy")
    const dramaMovies = await fetchMovie("drama")

    const movies =[
        {title:"Action Trillers", movies:actionMovies},
        {title:"DC", movies:dcMovies},
        {title:"Modern Movies", movies:modernMovies},
        {title:"Comedy Movies", movies:comedyMovies},
        {title:"Drama Stories", movies:dramaMovies},
    ]


    return <div>
        <header>
            <h1 style={{padding:"10px"}}>Movies Flix</h1>

            <MoviesPage movies={movies}/>
        </header>
    </div>
}

export default Movies
