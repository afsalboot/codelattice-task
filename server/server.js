const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDb = require("./config/db.js");
const itemRouter = require("./routes/itemRoutes.js")

dotenv.config();
const app = express();

connectDb();

app.use(cors());
app.use(express.json());

app.use("/api/item",itemRouter);

const PORT = process.env.PORT;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
