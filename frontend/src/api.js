import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// Create Item
export const createItem = async (itemData) => {
  try {
    const res = await API.post("/item/create", itemData);
    return res.data;
  } catch (err) {
    console.error("Create Item Error:", err.response?.data || err.message);
    throw err;
  }
};

// Fetch all items
export const fetchItems = async () => {
  try {
    const res = await API.get("/item/fetch-all");
    return res.data;
  } catch (err) {
    console.error("Fetch Items Error:", err.response?.data || err.message);
    throw err;
  }
};
