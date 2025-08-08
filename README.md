# AI Backend

A professional AI-powered backend service for data analysis from various sources with comprehensive text extraction and analysis capabilities.

## 🚀 Features

- **AI-Powered Text Extraction**: Extract and analyze text from images using advanced AI models
- **Multiple AI Providers**: Support for OpenAI, Anthropic, Google, X.AI, and DeepSeek models
- **Comprehensive Analysis**: Spelling check, grammar analysis, contextual summary, and alternative text suggestions
- **MongoDB Integration**: Complete request/response logging with performance metrics
- **Professional Architecture**: Modular structure with controllers, services, validators, and middlewares
- **Flexible Configuration**: Environment-based configuration for different deployment scenarios
- **Error Handling**: Comprehensive error handling with detailed logging
- **Request Validation**: Input validation using Joi schemas

## 📋 Table of Contents

- [Installation](#installation)
- [Configuration](#configuration)
- [API Documentation](#api-documentation)
- [Project Structure](#project-structure)
- [Available AI Models](#available-ai-models)
- [Usage Examples](#usage-examples)
- [Error Handling](#error-handling)
- [Contributing](#contributing)
- [License](#license)

## 🛠️ Installation

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (v5 or higher)
- AI API Key

### Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment setup**
   ```bash
   cp env.example .env
   ```

4. **Configure environment variables** (see [Configuration](#configuration))

5. **Start the server**
   ```bash
   # Development
   npm run dev
   
   # Production
   npm start
   ```

## ⚙️ Configuration

Configure the following environment variables in your `.env` file:

```env
# Server Configuration
PORT=3000
ALLOWED_ORIGINS=http://localhost:3000,https://yourdomain.com

# API Configuration
AI_API_KEY=your_AI_API_KEY_here
AI_BASE_URL=https://example.ai/api/v1

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/ai-analysis-system

# AI Model Mappings (JSON format)
AI_MODELS={"gpt-4o":"openai/gpt-4o","gpt-5":"openai/gpt-5","claude-3.5-sonnet":"anthropic/claude-3.5-sonnet","grok-4":"x-ai/grok-4","deepseek-r1":"deepseek/deepseek-r1"}
```

## 📚 API Documentation

### Base URL
```
http://localhost:3000/api
```

### Endpoints

#### **POST** `/analyze-image-text`
Extract and analyze text from images

**Request Body:**
```json
{
  "imageUrl": "https://example.com/image.jpg",
  "analysisModel": "gpt-4o"
}
```

**Response (Success):**
```json
{
  "success": true,
  "requestId": "req_1234567890_abc123",
  "imageUrl": "https://example.com/image.jpg",
  "usedModel": "openai/gpt-4o",
  "analysisResult": {
    "rawData": "AI raw response...",
    "jsonData": {
      "status": "success",
      "extracted_text": "Extracted text from image",
      "spelling_check": {
        "status": true,
        "issues": [],
        "corrections": []
      },
      "grammar_analysis": {
        "capitalization": {
          "is_correct": true,
          "comment": "Proper capitalization used"
        },
        "punctuation": {
          "is_correct": true,
          "comment": "Correct punctuation marks"
        }
      },
      "contextual_summary": {
        "meaning": "Brief summary of content",
        "tone": "Informative"
      },
      "alternative_texts": [
        {
          "text": "Alternative version 1",
          "reason": "More formal language"
        }
      ]
    }
  },
  "analyzedAt": "2024-01-01T12:00:00.000Z"
}
```

**Response (Error):**
```json
{
  "success": false,
  "error": "Invalid image URL format",
  "code": "INVALID_IMAGE_URL",
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

#### **GET** `/health`
Check service health status

**Response:**
```json
{
  "status": "OK",
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

## 🏗️ Project Structure

```
ai-backend/
├── src/
│   ├── database/
│   │   └── connection.js           # MongoDB connection configuration
│   ├── middlewares/
│   │   └── errorHandler.js         # Global error handling middleware
│   ├── models/
│   │   └── imageTextAnalysisModel.js # MongoDB schema for analysis requests
│   ├── prompts/
│   │   └── imageTextAnalysisPrompt.js # AI prompts for text analysis
│   ├── routes/
│   │   └── imageTextAnalysisRoutes.js # API route definitions
│   ├── validators/
│   │   └── imageTextAnalysisValidator.js # Request validation schemas
│   └── index.js                    # Application entry point
├── .env.example                    # Environment variables template
├── .gitignore                      # Git ignore rules
├── package.json                    # Project dependencies and scripts
└── README.md                       # Project documentation
```

## 🤖 Available AI Models

The system supports the following AI models through short-hand names:

| Short Name | Full Model Name | Provider |
|------------|-----------------|----------|
| `gpt-4o` | `openai/gpt-4o` | OpenAI |
| `gpt-5` | `openai/gpt-5` | OpenAI |
| `claude-3.5-sonnet` | `anthropic/claude-3.5-sonnet` | Anthropic |
| `claude-3-opus` | `anthropic/claude-3-opus` | Anthropic |
| `gemini-2.5-flash` | `google/gemini-2.5-flash` | Google |
| `gemini-pro` | `google/gemini-pro` | Google |
| `grok-4` | `x-ai/grok-4` | X.AI |
| `deepseek-r1` | `deepseek/deepseek-r1` | DeepSeek |

## 💡 Usage Examples

### Basic Text Extraction
```bash
curl -X POST http://localhost:3000/api/analyze-image-text \
  -H "Content-Type: application/json" \
  -d '{
    "imageUrl": "https://example.com/document.jpg",
    "analysisModel": "gpt-4o"
  }'
```

### Using Different AI Models
```bash
# Using Claude
curl -X POST http://localhost:3000/api/analyze-image-text \
  -H "Content-Type: application/json" \
  -d '{
    "imageUrl": "https://example.com/text-image.png",
    "analysisModel": "claude-3.5-sonnet"
  }'

# Using Gemini
curl -X POST http://localhost:3000/api/analyze-image-text \
  -H "Content-Type: application/json" \
  -d '{
    "imageUrl": "https://example.com/screenshot.jpg",
    "analysisModel": "gemini-2.5-flash"
  }'
```

## 🚨 Error Handling

The API returns standardized error responses with appropriate HTTP status codes:

### Error Response Format
```json
{
  "success": false,
  "error": "Error description",
  "code": "ERROR_CODE",
  "details": "Additional error details",
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

### Common Error Codes

| Code | Status | Description |
|------|--------|-------------|
| `MISSING_IMAGE_URL` | 400 | Image URL is required |
| `MISSING_ANALYSIS_MODEL` | 400 | Analysis model is required |
| `UNSUPPORTED_ANALYSIS_MODEL` | 400 | Unsupported analysis model |
| `INVALID_API_KEY` | 401 | API key is invalid |
| `API_QUOTA_EXCEEDED` | 429 | API quota exceeded |
| `SERVICE_UNAVAILABLE` | 503 | AI service temporarily unavailable |

## 🔧 Development

### Running in Development Mode
```bash
npm run dev
```

### Adding New AI Models
1. Update the `AI_MODELS` environment variable in `.env`
2. Restart the application

### Database Collections
- **imagetextanalyses**: Stores all analysis requests and responses

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👤 Author

**Kenan Gündoğan**

## 🙏 Acknowledgments

- [MongoDB](https://mongodb.com/) for database services
- [Express.js](https://expressjs.com/) for the web framework

---

For more information or support, please create an issue in the repository.
