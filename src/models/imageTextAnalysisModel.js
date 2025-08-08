const mongoose = require('mongoose');
const { v4: uuidv4 } = require('uuid');

const ImageTextAnalysisSchema = new mongoose.Schema({
    requestId: {
        type: String,
        required: [true, 'Request ID alanı zorunludur.'],
        unique: true,
        default: () => `req_${uuidv4()}`
    },
    sourceUrl: {
        type: String,
        required: [true, 'Source URL alanı zorunludur.'],
        match: [/^https?:\/\/.+/, 'Source URL geçerli bir URL formatında olmalıdır.']
    },
    usedModel: {
        type: String,
        required: [true, 'Kullanılan model belirtilmelidir.']
    },
    requestParameters: {
        type: mongoose.Schema.Types.Mixed,
        default: {}
    },
    analysisResult: {
        type: mongoose.Schema.Types.Mixed,
        required: function () {
            return this.status === 'completed';
        },
        validate: {
            validator: function (v) {
                if (this.status === 'completed') {
                    return v && Object.keys(v).length > 0;
                }
                return true;
            },
            message: 'Analysis result completed durumunda boş olamaz.'
        }
    },
    status: {
        type: String,
        enum: {
            values: ['pending', 'processing', 'completed', 'failed'],
            message: 'Status yalnızca pending, processing, completed veya failed olabilir.'
        },
        default: 'completed'
    },
    errorInfo: {
        message: { type: String },
        code: {
            type: String,
            enum: {
                values: ['NETWORK_ERROR', 'MODEL_ERROR', 'VALIDATION_ERROR', 'UNKNOWN'],
                message: 'Error code yalnızca NETWORK_ERROR, MODEL_ERROR, VALIDATION_ERROR veya UNKNOWN olabilir.'
            }
        },
        details: mongoose.Schema.Types.Mixed
    }
}, {
    timestamps: true
});

// Indexler
ImageTextAnalysisSchema.index({ status: 1 });
ImageTextAnalysisSchema.index({ usedModel: 1, createdAt: -1 });

ImageTextAnalysisSchema.set('toJSON', { virtuals: true, versionKey: false });

const ImageTextAnalysis = mongoose.model('ImageTextAnalysis', ImageTextAnalysisSchema);

module.exports = ImageTextAnalysis;
