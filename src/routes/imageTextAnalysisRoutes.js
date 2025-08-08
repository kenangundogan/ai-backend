const express = require('express');
const axios = require('axios');
const ImageTextAnalysis = require('../models/imageTextAnalysisModel');
const imageTextPrompt = require('../prompts/imageTextAnalysisPrompt');
const { validateImageTextAnalysis } = require('../validators/imageTextAnalysisValidator');

const router = express.Router();

const {
    AI_API_KEY,
    AI_BASE_URL,
    AI_MODELS
} = process.env;

let AI_MODELS_MAP = {};
try {
    AI_MODELS_MAP = JSON.parse(AI_MODELS || '{}');
} catch (err) {
    console.error('AI_MODELS parse hatası:', err.message);
}

const createHeaders = () => ({
    'Authorization': `Bearer ${AI_API_KEY}`,
    'Content-Type': 'application/json',
    'HTTP-Referer': 'http://localhost:3000',
    'X-Title': 'AI Image Text Analysis System'
});

const parseResponse = (raw) => {
    const result = { rawData: raw, jsonData: null };
    try {
        result.jsonData = JSON.parse(raw);
        return result;
    } catch { }
    const match = raw.match(/```json\s*([\s\S]*?)\s*```/);
    if (match?.[1]) {
        try {
            result.jsonData = JSON.parse(match[1].trim());
        } catch { }
    }
    return result;
};

router.post('/analyze-image-text', async (req, res, next) => {
    const allowedModels = Object.keys(AI_MODELS_MAP);
    const validationError = validateImageTextAnalysis(req.body, allowedModels);
    if (validationError) return next(validationError);

    const { imageUrl, analysisModel } = req.body;

    try {
        const model = AI_MODELS_MAP[analysisModel];
        if (!AI_API_KEY || !AI_BASE_URL) {
            throw { status: 500, code: 'CONFIG_ERROR', message: 'AI API yapılandırması eksik' };
        }

        const aiRes = await axios.post(
            `${AI_BASE_URL}/chat/completions`,
            {
                model,
                messages: [
                    {
                        role: 'user', content: [
                            { type: 'text', text: imageTextPrompt },
                            { type: 'image_url', image_url: { url: imageUrl } }
                        ]
                    }
                ]
            },
            { headers: createHeaders() }
        );

        const parsed = parseResponse(aiRes.data.choices[0].message.content);
        const dbRecord = await new ImageTextAnalysis({
            sourceUrl: imageUrl,
            usedModel: model,
            analysisResult: parsed,
            status: 'completed'
        }).save();

        return res.json({
            success: true,
            requestId: dbRecord.requestId,
            imageUrl,
            usedModel: model,
            analysisResult: parsed,
            analyzedAt: new Date().toISOString()
        });

    } catch (err) {
        next(err);
    }
});

module.exports = router;
