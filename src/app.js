const express = require('express');
const cors = require('cors');
const os = require('os');
require('dotenv').config();

const { connectToDatabase } = require('./database/connection');
const errorHandler = require('./middlewares/errorHandler');
const imageTextAnalysisRoutes = require('./routes/imageTextAnalysisRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

/* ----------------------------- MIDDLEWARES ----------------------------- */
app.use(cors({
    origin: process.env.ALLOWED_ORIGINS ? process.env.ALLOWED_ORIGINS.split(',') : true,
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

/* ------------------------------- ROUTES -------------------------------- */
app.use('/api', imageTextAnalysisRoutes);

app.get('/', (req, res) => {
    res.json({
        message: 'AI Backend',
        description: 'Çeşitli kaynaklardan veri analizi yapan AI destekli Backend',
        availableServices: {
            'image-text-analysis': 'Resim üzerindeki yazıları çıkarma ve analiz etme',
            'coming-soon': 'Web sitesi metin analizi, döküman analizi ve daha fazlası...'
        },
        endpoints: {
            '/api/analyze-image-text': 'POST - Resim üzerindeki yazıları çıkarır ve analiz eder',
            '/health': 'GET - API sistem durumu'
        }
    });
});

app.get('/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

/* --------------------------- ERROR HANDLING ---------------------------- */
app.use(errorHandler);

/* ------------------------- SERVER START LOGIC -------------------------- */
function getLocalIP() {
    const interfaces = os.networkInterfaces();
    for (const name of Object.keys(interfaces)) {
        for (const net of interfaces[name]) {
            if (net.family === 'IPv4' && !net.internal) {
                return net.address;
            }
        }
    }
    return 'localhost';
}

const localIP = getLocalIP();

const startServer = async () => {
    try {
        await connectToDatabase();
        app.listen(PORT, '10.34.10.60', () => {
            console.log(`----------------------------------------------------------`);
            console.log(`AI Backend çalışıyor:`);
            console.log(`Local:                 http://localhost:${PORT}`);
            console.log(`Network:               http://${localIP}:${PORT}`);
            console.log(`API Endpoints:         http://${localIP}:${PORT}/api/`);
            console.log(`Health Check:          http://${localIP}:${PORT}/health`);
            console.log(`Allowed Origins:       ${process.env.ALLOWED_ORIGINS}`);
            console.log(`API Documentation:     http://${localIP}:${PORT}/api/docs`);
            console.log(`----------------------------------------------------------`);
        });
    } catch (error) {
        console.error('Sunucu başlatma hatası:', error.message);
        process.exit(1);
    }
};

/* -------------------------- PROCESS EVENTS ----------------------------- */
process.on('unhandledRejection', (reason) => {
    console.error('Unhandled Rejection:', reason);
});
process.on('uncaughtException', (err) => {
    console.error('Uncaught Exception:', err);
    process.exit(1);
});

/* --------------------------- START SERVER ------------------------------ */
startServer();

module.exports = app;
