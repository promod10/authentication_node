const dotenv = require('dotenv');
dotenv.config();
const cookieParser = require('cookie-parser');
const cors = require('cors');
const connectToDb = require('../src/config/db');
const { connectDB } = require('../src/config/postgresDB');
// const errorMiddleware = require('./middlewares/error');


const express = require('express');
const app = express();

connectToDb(); // Connect to MongoDB
connectDB(); // Connect to PostgreSQL
app.use(
    cors({
        origin: [process.env.CLIENT_URL],
        methods: ['GET', 'POST', 'PUT', 'DELETE'],
        credentials: true,
    })
)
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// app.use(errorMiddleware);


app.get('/', (req, res) => res.send('Project Setup Successfully!'));






module.exports = app;