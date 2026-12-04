const User = require("../models/User");

// Get Favorites
const getFavorites = async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .populate("favorites.item");

    res.status(200).json({
      success: true,
      data: user.favorites
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Add Favorite
const addFavorite = async (req, res) => {
  try {
    const { item, itemType } = req.body;

    if (!item || !["Pharaoh", "Artifact"].includes(itemType)) {
      return res.status(400).json({
        success: false,
        message: "Invalid favorite data"
      });
    }

    const user = await User.findById(req.user._id);

    const exists = user.favorites.some(
      favorite =>
        favorite.item.toString() === item &&
        favorite.itemType === itemType
    );

    if (exists) {
      return res.status(400).json({
        success: false,
        message: "Already in favorites"
      });
    }

    user.favorites.push({ item, itemType });
    await user.save();

    res.status(200).json({
      success: true,
      message: "Added to favorites"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Remove Favorite
const removeFavorite = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    user.favorites = user.favorites.filter(
      favorite => favorite._id.toString() !== req.params.id
    );

    await user.save();

    res.status(200).json({
      success: true,
      message: "Removed from favorites"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getFavorites,
  addFavorite,
  removeFavorite
};