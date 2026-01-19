# DeepSeek API Setup Guide

## Quick Setup

Update your `backend/.env` file with:

```env
LLM_API_URL=https://api.deepseek.com/v1/chat/completions
LLM_API_KEY=sk-84b78e39161d49e081bb04d0fcc99fd9
LLM_MODEL=deepseek-chat
```

## Available DeepSeek Models

- `deepseek-chat` - Main chat model (recommended)
- `deepseek-coder` - Code-focused model

## Configuration

The backend now supports DeepSeek API automatically. It uses OpenAI-compatible format, so just set:

1. **API URL**: `https://api.deepseek.com/v1/chat/completions`
2. **API Key**: Your DeepSeek API key (starts with `sk-`)
3. **Model**: `deepseek-chat` (or `deepseek-coder` for code)

## Testing

After updating `.env`, restart your backend:

```bash
cd backend
npm run dev
```

Then test the chat functionality - it should work with DeepSeek!

## Advantages of DeepSeek

- ✅ Fast inference
- ✅ Good quality responses
- ✅ OpenAI-compatible API (easy integration)
- ✅ Competitive pricing
- ✅ No need for model hosting/deployment

## API Format

DeepSeek uses standard OpenAI format:
```json
{
  "model": "deepseek-chat",
  "messages": [
    {"role": "system", "content": "..."},
    {"role": "user", "content": "..."}
  ],
  "temperature": 0.7,
  "max_tokens": 4000
}
```

The backend automatically formats requests correctly for DeepSeek.
