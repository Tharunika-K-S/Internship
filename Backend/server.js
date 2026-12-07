
const express = require('express');
const connectDB = require('./config/db');
const helmet = require('helmet');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const errorHandler = require('./middleware/errorMiddleware');

const http = require('http');
const { Server } = require('socket.io');

require('dotenv').config();

const app = express();

// Create HTTP server
const server = http.createServer(app);

// Initialize Socket.IO
const io = new Server(server, {
    cors: {
        origin: [
            'http://localhost:5173',
            'http://localhost:5174'
        ],
        methods: ['GET', 'POST'],
        credentials: true
    }
});

// Express middleware
app.use(cors({
    origin: [
        'http://localhost:5173',
        'http://localhost:5174'
    ],
    credentials: true
}));

app.use(helmet());
app.use(cookieParser());
app.use(express.json());

// Make Socket.IO available inside Express routes
app.set('io', io);

// Routes
app.use('/auth', require('./routes/authRoutes'));
app.use('/tasks', require('./routes/taskRoutes'));
app.use('/api', require('./routes/uploadRoutes'));
app.use('/ai', require('./routes/aiRoutes'));

// Test API
app.get('/', (req, res) => {
    res.send('Get API working');
});

app.get('/api', (req, res) => {
    res.send('Get API working');
});
require('./sockets/chatSocket')(io);
// Global error handler
app.use(errorHandler);

// Start server after MongoDB connection
const startServer = async () => {

    try {

        await connectDB();

        server.listen(3000, () => {
            console.log('Server running on port 3000');
        });

    } catch (error) {

        console.log('Server startup failed:', error.message);
        process.exit(1);

    }

};

startServer();
