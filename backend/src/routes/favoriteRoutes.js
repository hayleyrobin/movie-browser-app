// Maps routes to the controller functions

const express = require("express");
const { getAllFavorites, createFavorite } = require("../controllers/favoriteController");

// Create a router for favorite-related routes
const router = express.Router();

// Define routes for getting all favorites and adding a new favorite
router.get("/", getAllFavorites); // call controller functions
router.post("/", createFavorite);

module.exports = router;
