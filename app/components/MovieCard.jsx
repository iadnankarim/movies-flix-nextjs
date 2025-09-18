"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"

const MovieCard = ({ movie }) => {
    const [isHovering, setIsHovering] = useState(false)
    const router = useRouter()
    const pixel = movie.artworkUrl100.replace("100x100", "500x500")
    return (
        <div className='movie-card'
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
            onClick={()=>router.push(`/${movie.trackId}`)}
        >

            {isHovering && movie.previewUrl ? (<video
                src={movie.previewUrl}
                autoPlay
                loop
                muted
                className='hover-preview'
            />) : (<img src={pixel} alt={movie.trackName} />)}


            <div className="details">
                <p>{movie.trackName}</p>
                <p>{movie.primaryGenreName}</p>
            </div>
        </div>
    )
}

export default MovieCard
