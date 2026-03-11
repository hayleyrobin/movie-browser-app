// Request / Response logic
// Handles http requests, process user input, coordinate model and view, return responses

const favoriteModel = require("../models/favoriteModel");

// Controller to handle fetching all favorite movies
const getAllFavorites = async (req, res) => {
  try {
    const favorites = await favoriteModel.getAllFavorites(); // request model functions
    res.json(favorites); // get result
  } catch (err) {
    console.error("Error getting favorites:", err);
    res.status(500).json({ message: err.message });
  }
};

// Controller to handle adding a new favorite movie
const createFavorite = async (req, res) => {
  try {
      console.log("req.body:", req.body);

      const { movie_id, title, poster_path } = req.body;
      console.log("movie_id:", movie_id);
      console.log("title:", title);
      console.log("poster_path:", poster_path);

      if (!movie_id || !title) {
        return res.status(400).json({
          error: "movie_id and title are required"
        });
      }
    const newFavorite = await favoriteModel.createFavorite(req.body);  // request model function s
    res.status(201).json(newFavorite);
  } catch (err) {
    console.error("Error adding favorite:", err);
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getAllFavorites, createFavorite};