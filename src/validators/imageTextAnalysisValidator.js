const Joi = require('joi');

const imageTextAnalysisSchema = (allowedModels) => Joi.object({
    imageUrl: Joi.string()
        .pattern(/^https?:\/\/.+$/)
        .required()
        .messages({
            'string.empty': 'Image URL alanı zorunludur.',
            'string.pattern.base': 'Image URL geçerli bir HTTP veya HTTPS formatında olmalıdır.',
            'any.required': 'Image URL alanı zorunludur.'
        }),
    analysisModel: Joi.string()
        .trim()
        .required()
        .valid(...allowedModels)
        .messages({
            'string.empty': 'Analysis model alanı zorunludur.',
            'any.required': 'Analysis model alanı zorunludur.',
            'any.only': `Analysis model yalnızca şu değerlerden biri olabilir: ${allowedModels.join(', ')}`
        })
});


module.exports = {
    validateImageTextAnalysis: (data, allowedModels) => {
        const { error } = imageTextAnalysisSchema(allowedModels).validate(data, { abortEarly: false });
        if (!error) return null;

        const fields = {};
        error.details.forEach((detail) => {
            const field = detail.path.join('.');
            fields[field] = detail.message;
        });

        return {
            status: 400,
            code: 'VALIDATION_ERROR',
            message: 'Gönderilen istek verilerinde hata var.',
            fields
        };
    }
};
