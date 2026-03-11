// talk directly to Postgres(only talks to database)
// dataschema , database operations, data transformation, buisness logic validation

const pool = require("../db/db"); // Import the database connection pool

// Fetch all favorite movies from the database
const getAllFavorites = async () => {
  const result = await pool.query("SELECT * FROM favorites ORDER BY id DESC");
  console.log("Running query: SELECT * FROM favorites");
  return result.rows;
};

// Add a new favorite movie to the database
const createFavorite = async (movie) => {
  const { movie_id, title, poster_path } = movie;
  const result = await pool.query(
    "INSERT INTO favorites (movie_id, title, poster_path) VALUES ($1, $2, $3) RETURNING *",
    [movie_id, title, poster_path]
  );

  return result.rows[0];
};
module.exports = { getAllFavorites, createFavorite};