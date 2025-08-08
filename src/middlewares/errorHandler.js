module.exports = (err, req, res, next) => {
    // Joi veya manuel validasyon hataları
    if (err.code === 'VALIDATION_ERROR' && err.fields) {
        return res.status(err.status || 400).json({
            success: false,
            error: err.message || 'Validasyon hatası',
            code: err.code,
            fields: err.fields
        });
    }

    // Mongoose validasyon hataları
    if (err.name === 'ValidationError') {
        const fields = {};
        for (const field in err.errors) {
            fields[field] = err.errors[field].message;
        }
        return res.status(400).json({
            success: false,
            error: 'Validasyon hatası',
            code: 'VALIDATION_ERROR',
            fields
        });
    }

    // Bizim manuel fırlattığımız özel hatalar
    if (err.status && err.code) {
        return res.status(err.status).json({
            success: false,
            error: err.message,
            code: err.code
        });
    }

    // Beklenmeyen hatalar
    console.error(err);
    return res.status(500).json({
        success: false,
        error: 'Beklenmeyen bir hata oluştu',
        code: 'INTERNAL_SERVER_ERROR'
    });
};
