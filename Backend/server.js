
require('dotenv').config()

const express = require('express')
const connectDB = require('./config/db')
const helmet = require('helmet')

const app = express()

const errorHandler = require('./middleware/errorMiddleware')

app.use(express.json())

connectDB()

// Security headers
app.use(helmet())

// Print response headers
app.use((req, res, next) => {

    res.on('finish', () => {

        console.log('\n========== RESPONSE HEADERS ==========')

        console.log(res.getHeaders())

        console.log('\n========== ALL SENT HEADERS ==========')

        console.log(res.getHeaders())

        console.log('======================================\n')
    })

    next()
})

// Routes
app.use('/tasks', require('./routes/taskRoutes'))

app.get('/', (req, res) => {
    res.send("Get api working")
})

app.get('/api', (req, res) => {
    res.send("Get api")
})

// Error Handler - Always after routes
app.use(errorHandler)

app.listen(3000, () => {
    console.log('server running on 3000')
})
