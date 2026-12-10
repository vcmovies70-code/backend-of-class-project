require('dotenv').config();

const express = require('express');
const app = express();
const cors = require('cors');
const connectDB = require('./config/db');
const userRoute = require('./route/userRoute.js');
const blogRoutes = require('./route/blogRoute.js');
const productRoutes = require('./route/productRoute.js');

// Middleware
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT;

// home route
app.get('/', (req, res) => {
    res.send('Hello Whoba Ogo Foundation');
});

// routes
app.use('/api/users', userRoute);
app.use('/api/blogs', blogRoutes);
app.use("/api/products", productRoutes);

connectDB();

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});