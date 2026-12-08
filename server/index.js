
const cors = require('cors');
const express = require('express');
const app = express();

const db = require('./config/db');
const menuRoutes = require('./routes/menuRoutes');
const contactRoutes = require('./routes/contactRoutes');
const adminRoutes = require('./routes/adminRoutes');

app.use(cors({
    origin: 'https://savora-frontend.vercel.app'
}));

app.use(express.json());

app.use((req, res, next) => {
    console.log("Incoming request:", req.method, req.url);
    next();
});

app.get('/about', (req, res) => {
    res.send("Welcome to our Restaurant");
});

app.use('/api/menu', menuRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/admin', adminRoutes);

// Ensure database connection before processing requests
const handler = async (req, res) => {
    try {
        await db();
        return app(req, res);
    } catch (err) {
        console.error("Database connection failed:", err.message);
        return res.status(500).json({
            message: "Database connection failed"
        });
    }
};

// Local development
if (require.main === module) {
    db()
        .then(() => {
            app.listen(5000, () => {
                console.log("Server is listening to port 5000");
            });
        })
        .catch(err => {
            console.error("Server startup failed:", err.message);
        });
}

module.exports = handler;
