const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const cors = require('cors');

dotenv.config();
connectDB();

const app = express();


// Configure CORS with a whitelist so multiple dev origins are allowed
const whitelist = [
	'http://localhost:5173',
	'http://localhost:5174',
	'http://13.60.47.145:5173',
	'http://16.171.25.124:5173'
];

const corsOptions = {
	origin: function (origin, callback) {
		// allow requests with no origin (like curl, Postman)
		if (!origin) return callback(null, true);
		if (whitelist.indexOf(origin) !== -1) {
			callback(null, true);
		} else {
			callback(new Error('Not allowed by CORS'));
		}
	},
	methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
	allowedHeaders: ['Content-Type', 'Authorization'],
	credentials: true
};

app.use(cors(corsOptions));
// Note: avoid registering app.options with '*' directly — let the cors middleware
// manage preflight headers for registered routes to prevent Express path parsing errors.

app.use(express.json());


app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/courses', require('./routes/courseRoutes'));
app.use('/api/chat', require('./routes/chatRoutes'));

const PORT = process.env.PORT || 5000;
app.listen(PORT,'0.0.0.0', () => console.log(`Server running on port ${PORT}`));
