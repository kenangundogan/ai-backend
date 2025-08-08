const mongoose = require('mongoose');

// MongoDB bağlantı konfigürasyonu
const connectToDatabase = async () => {
    try {
        const mongoUri = process.env.MONGODB_URI;
        
        await mongoose.connect(mongoUri, {});

        console.log('MongoDB bağlantısı başarılı');
        console.log(`Database: ${mongoose.connection.db.databaseName}`);
        
    } catch (error) {
        console.error('MongoDB bağlantı hatası:', error.message);
        process.exit(1);
    }
};

// MongoDB bağlantı olayları
mongoose.connection.on('connected', () => {
    console.log('MongoDB bağlandı');
});

mongoose.connection.on('error', (error) => {
    console.error('MongoDB bağlantı hatası:', error);
});

mongoose.connection.on('disconnected', () => {
    console.log('MongoDB bağlantısı kesildi');
});

// Uygulama kapatılırken bağlantıyı kapat
process.on('SIGINT', async () => {
    try {
        await mongoose.connection.close();
        console.log('MongoDB bağlantısı kapatıldı');
        process.exit(0);
    } catch (error) {
        console.error('MongoDB bağlantı kapatma hatası:', error);
        process.exit(1);
    }
});

module.exports = { connectToDatabase };
