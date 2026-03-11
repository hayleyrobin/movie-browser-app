import MoviesListed from "../components/MoviesListed";
import { useEffect, useState } from "react";

function FavoritesPage() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        const response = await fetch("http://localhost:5001/api/favorites"); // calls backend
        const data = await response.json(); // converts response into javascript data
        console.log("Fetched favorites:", data);
        setFavorites(data); // store in state
      } catch (error) {
        console.error("Error fetching favorites:", error);
      }
    };

    fetchFavorites();
  }, []);

  if (favorites.length === 0) {
    return <p>No favorite movies added yet.</p>;
  }

  return (
    <div className="favorites-page">
        <h2>Your Favorite Movies</h2>
        <MoviesListed movies={favorites} />
    </div>
  );
}

export default FavoritesPage;