const mongoose = require('mongoose');
const MONGODB_URI = process.env.MONGO_URI;
const DB_NAME = process.env.DB_NAME;

const connectToDb = async () => {
    try {
        const connectionInstance = await mongoose.connect(`${MONGODB_URI}/${DB_NAME}`);
        console.log("Connected to MongoDB Successfully!");
        console.log(`\n MongoDB connected !! DB HOST: ${connectionInstance.connection.host}`);
        
    } catch (error) {
        console.log("Error in Database Connection");
        console.log("MongoDB connection having problem", error);
        process.exit(1)
    }
}

module.exports = connectToDb;