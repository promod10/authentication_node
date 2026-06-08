const dotenv = require('dotenv');
dotenv.config();
const cookieParser = require('cookie-parser');
const cors = require('cors');
const connectToDb = require('../src/config/db');
const { connectDB } = require('../src/config/postgresDB');


const express = require('express');
const app = express();

connectToDb();
connectDB();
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






app.get('/', (req, res) => res.send('Project Setup Successfully!'));






module.exports = app;