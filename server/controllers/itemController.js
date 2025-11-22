const Item = require("../models/Item.js");

const createItem = async (req, res) => {
  try {
    const item = await Item.create(req.body);
    return res.status(201).json({ success: true, message: "created" });
  } catch (err) {
    return res.status(500).json({ ERR: err.message });
  }
};

const fetchItems = async (req, res) => {
  try {
    const item = await Item.find();
    return res.status(200).json({ message: "Fetched", item });
  } catch (err) {
    return res.status(500).json({ ERR: err.message });
  }
};

module.exports = { createItem, fetchItems };
