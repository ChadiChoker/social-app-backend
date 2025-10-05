const express = require('express');
const bodyParser = require('body-parser');
const { connectDb, sequelize } = require('./database.js');
const cors = require('cors')
const jwt = require('jsonwebtoken');
const userRoutes = require('./routes/userRoutes.js')
const postRoutes = require('./routes/postRoutes.js')

const app = express();

const jwtSecret = 'test-secret'


app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use(cors());

const port = 3000;
connectDb();

app.use('/users', userRoutes);
app.use('/posts', postRoutes);
app.use('/uploads', express.static('uploads'));

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
