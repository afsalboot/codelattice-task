const mongoose = require("mongoose")

const connectDb = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("DB connected!");
    } catch (err) {
        console.log("DB ERR:",err.message);
    }
}

module.exports = connectDb;