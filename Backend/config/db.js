const mongoose = require("mongoose");

const connectDB = async (MONGO_URI) => {
    try {
        if (!MONGO_URI) {
            throw new Error("MongoDB URI is missing! Did you set MONGO_URI in .env?");
        }

        const conn = await mongoose.connect(MONGO_URI);
        console.log(`MongoDB connected: ${conn.connection.host}`);
    } catch (error) {
        console.error("MongoDB connection error:", error.message);
        process.exit(1);
    }
};

module.exports = connectDB;
