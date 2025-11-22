const express = require("express");
const {
  createItem,
  fetchItems,
} = require("../controllers/itemController.js");
const router = express.Router();

router.post("/create", createItem);
router.get("/fetch-all", fetchItems);

module.exports = router;
