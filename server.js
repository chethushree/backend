const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();
const taskRoutes = require('./routes/taskRoutes');

const app = express();
app.use(express.json());
app.use('/api/tasks',taskRoutes);

const startServer = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('mongodb connected');

        app.listen(process.env.PORT, () => {
        console.log(`server is running on port ${process.env.PORT}`);
    });
    } catch (err) {
        console.error('error in connecting to mongodb:',err);
        process.exit(1);
    }
};

startServer();