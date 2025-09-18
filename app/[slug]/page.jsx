"use client";
import React from "react";

import { useEffect, useState } from "react";

const page = ({ params }) => {
  const { slug } = React.use(params);
  const [movie, setmovie] = useState(null);

  useEffect(() => {
    const fetchMovieDetails = async () => {
      const api = await fetch(`https://itunes.apple.com/lookup?id=${slug}`);
      const data = await api.json();
      setmovie(data.results[0]);
      console.log("movie data = ", data);
    };
    fetchMovieDetails();
  }, [slug]);

  if (!movie) {
    return (
      <>
        <div className="loader-container">
          <div className="spinner"></div>
        </div>
      </>
    );
  }
  const pixel = movie.artworkUrl100.replace("100x100", "500x500");


  return (
    <div className="movie-detail-page">
      <div className="movie-detail-container">
        <video
          src={movie.previewUrl}
          controls
          autoPlay
          className="movie-video"
          style={{ border: "1px solid blue" }}
        />
        <div className="movie-info">
          <h1>{movie.trackName}</h1>
          <p>
            <strong>Genere:</strong> {movie.primaryGenreName}
          </p>
          <p>
            <strong>Release Date : </strong> {movie.releaseDate}
          </p>
          <p>
            <strong>Rating :</strong> {movie.contentAdvisoryRating}
          </p>
          <p><strong>Description</strong>{movie.longDescription}</p>
        </div>
      </div>
        <button className="back-button" onClick={()=>window.history.back()}>Go to Home</button>
    </div>
  );
};

export default page;