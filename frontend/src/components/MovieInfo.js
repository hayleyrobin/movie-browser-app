import { Link } from 'react-router-dom';
import { FaHeart, FaRegHeart } from 'react-icons/fa'; // Import heart icons
import { useState, useEffect } from 'react';

const MovieInfo = ({ movie }) => {
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => { // Check if the movie is already a favorite
    const checkIfFavorite = async () => {
      try{
        const response = await fetch("http://localhost:5001/api/favorites"); // calls backend
        const favorites = await response.json(); // converts response into javascript data

        const isFav = favorites.some((fav) => fav.movie_id === movie.id);
        setIsFavorite(isFav);
      } catch(error){
        console.error("Error checking favorites:", error);
      }
    };
    checkIfFavorite(); 
  }, [movie.id]);

  // sends the movie to your backend wit
  const handleAddFavorite = async () => {
    try {
      const response = await fetch("http://localhost:5001/api/favorites", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          movie_id: movie.id,
          title: movie.title,
          poster_path: movie.poster_path,
          overview: movie.overview,
          vote_average: movie.vote_average,
          release_date: movie.release_date,
        }),
      });

      if(!response.ok)// if response was not succesfull
      {
        throw new Error("Failed to add favorite");
      }

      const data = await response.json();
      console.log("added favorite:", data);

      //then turns the heart red with
      setIsFavorite(true);
      
    } catch (error) {
      console.error("Error adding favorite:", error);
    }

  }

  // Add or remove movie from favorites
  const toggleFavorite = async (e) => { 
    e.preventDefault();

    if(isFavorite){
      console.log("Already favorited. Delete endpoint not added yet.");
      return;
    }
    await handleAddFavorite();
  };
    return (
        <div className="movie-info-card">
            <Link to={`/movie/${movie.id}`} style={{ textDecoration: 'none'}}>
                <img src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`} alt={movie.title} />
                <h3>{movie.title}</h3>
                <p>{movie.overview}</p>  
            </Link>
            <button
                onClick={(e) => toggleFavorite(e)}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "24px",
                  marginTop: "5px",
                  color: isFavorite ? "red" : "white",
                }}>
                {isFavorite ? <FaHeart /> : <FaRegHeart />}
            </button>
        </div>
    );
};

export default MovieInfo;