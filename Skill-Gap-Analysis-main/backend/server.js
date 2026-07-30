const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');

dotenv.config();

const authRoutes = require('./routes/auth');
const analyzeRoutes = require('./routes/analyze');
const resumeRoutes = require('./routes/resume');
const skillsRoutes = require('./routes/skills');
const jobRoutes = require('./routes/jobRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Seed sample login user
const seedDemoUser = async () => {
    try {
        const demoEmail = 'user@example.com';
        const existingUser = await User.findOne({ email: demoEmail });
        if (!existingUser) {
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash('password123', salt);
            await User.create({
                name: 'Demo User',
                email: demoEmail,
                password: hashedPassword,
                skills: ['JavaScript', 'React', 'Node.js'],
                education: 'B.S. Computer Science',
                experience: 3
            });
            console.log('Demo user created: user@example.com / password123');
        }
    } catch (err) {
        console.error('Error seeding demo user:', err.message);
    }
};

// Database Connection with in-memory fallback
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
            serverSelectionTimeoutMS: 2000
        });
        console.log('MongoDB Connected to local instance');
        await seedDemoUser();
    } catch (err) {
        console.log('Local MongoDB connection failed. Starting MongoMemoryServer fallback...');
        const { MongoMemoryServer } = require('mongodb-memory-server');
        const mongoServer = await MongoMemoryServer.create();
        const mongoUri = mongoServer.getUri();
        await mongoose.connect(mongoUri);
        console.log('Connected to In-Memory MongoDB');
        await seedDemoUser();
    }
};

connectDB();

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/analyze', analyzeRoutes);
app.use('/api/resume', resumeRoutes);
app.use('/api/skills', skillsRoutes);
app.use('/api/jobs', jobRoutes);

// Health Check
app.get('/', (req, res) => {
    res.send('API is running...');
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});