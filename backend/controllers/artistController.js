const db = require("../models");
const Artists = db.Artists;
const { Op } = db.Sequelize;

exports.getAllArtists = async (req, res) => {
  try {
    const artists = await Artists.findAll({
      order: [["id", "DESC"]],
    });
    res.json({
      success: true,
      count: artists.length,
      data: artists,
    });
  } catch (error) {
    console.error("Error fetching artists:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch artists",
      error: error.message,
    });
  }
};

exports.getArtistById = async (req, res) => {
  try {
    const artist = await Artists.findByPk(req.params.id);
    if (!artist) {
      return res.status(404).json({
        success: false,
        message: "Artist tidak ditemukan",
      });
    }
    res.json({
      success: true,
      data: artist,
    });
  } catch {
    console.error("Error fetching artist:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch artists",
      error: error.message,
    });
  }
};

exports.createArtist = async (req, res) => {
  try {
    const { name, genre, img } = req.body;
    if (!name || !name || !img) {
      return res.status(400).json({
        success: false,
        message: "Name, Genre, Image are required",
      });
    }

    const artist = await Artists.create({
      name,
      genre,
      img,
    });

    res.status(201).json({
      success: true,
      message: "Artist created successfully",
      data: artist,
    });
  } catch {
    console.error("Error creating book:", error);
    // Handle validation errors
    if (error.name === "SequelizeValidationError") {
      return res.status(400).json({
        success: false,
        message: "Validation error",
        errors: error.errors.map((e) => ({
          field: e.path,
          message: e.message,
        })),
      });
    }
    res.status(500).json({
      success: false,
      message: "Failed to create book",
      error: error.message,
    });
  }
};

exports.updateArtist = async (req, res) => {
  try {
    const artist = await Artists.findByPk(req.params.id);
    if (!artist) {
      return res.status(404).json({
        success: false,
        message: "artist not found",
      });
    }
    const { name, genre, img } = req.body;
    await artist.update({
      name: name || artist.name,
      genre: genre || artist.genre,
      img: img !== undefined ? img : artist.img,
    });
    res.json({
      success: true,
      message: "Artist updated successfully",
      data: artist,
    });
  } catch (error) {
    console.error("Error updating artist:", error);
    // Handle validation errors
    if (error.name === "SequelizeValidationError") {
      return res.status(400).json({
        success: false,
        message: "Validation error",
        errors: error.errors.map((e) => ({
          field: e.path,
          message: e.message,
        })),
      });
    }
    res.status(500).json({
      success: false,
      message: "Failed to update artist",
      error: error.message,
    });
  }
};

exports.deleteArtist = async (req, res) => {
  try {
    const artist = await Artists.findByPk(req.params.id);
    if (!artist) {
      return res.status(404).json({
        success: false,
        message: "Artist not found",
      });
    }
    await artist.destroy();
    res.json({
      success: true,
      message: "Artist deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting Artist:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete Artist",
      error: error.message,
    });
  }
};
