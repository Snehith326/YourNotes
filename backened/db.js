const mongoose = require('mongoose');

// IMPORTANT: Use "mongo" instead of localhost for Docker networking
const mongourl = process.env.MONGO_URL || "mongodb://mongo:27017/inotebook";


// Connect to MongoDB
const connectToMongo = () => {
    mongoose.connect(mongourl)
        .then(() => {
            console.log("Connected successfully to MongoDB (Docker)");
        })
        .catch((err) => {
            console.error("Connection error:", err);
        });
};

module.exports = connectToMongo;
