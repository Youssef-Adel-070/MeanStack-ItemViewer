const Item = require("../models/item.model");

const getItems = async (req, res) => {
  try {
    const items = await Item.find();

    res.status(200).json({
      message: "Items fetched successfully",
      data: items
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  getItems
};