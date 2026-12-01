const express = require('express');
const connectDB = require('./config/db');
const helmet=require('helmet')
const app = express();
const cors=require('cors')
const errorHandler=require('./middleware/errorMiddleware')
require('dotenv').config();

connectDB();
app.use(cors({
    origin: 'http://localhost:5173',
}))
app.use(helmet())
app.use(express.json());//accessing data from req it will convert raw data into json format

app.use('/tasks', require('./routes/taskRoutes'));
app.use('/api', require('./routes/uploadRoutes'));

app.get('/', (req, res) => {
    console.log(res.getHeaders());
    res.send("Get API working");
});

app.get('/api', (req, res) => {
    console.log(res.getHeaders());
    res.send("Get API working");
});
app.use(errorHandler)
app.listen(3000, () => {
    console.log('Server running on port 3000');
});