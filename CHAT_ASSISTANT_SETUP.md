# Support Chat Assistant Setup Guide

This guide explains how to set up and use the LLM-based support assistant for the Autonex Annotation & QC Training platform.

## Overview

The support chat assistant is an AI-powered help system that can answer questions about:
- Course content and training materials
- Error categorization and annotation processes
- Task status definitions
- Quiz questions and explanations
- General onboarding guidance

## Features

- **RAG (Retrieval Augmented Generation)**: Searches through all course content to provide accurate, context-aware answers
- **Source Citations**: Shows which training materials were used to answer each question
- **Conversation History**: Maintains context across multiple messages
- **Fallback Mode**: Works even without LLM API (uses keyword search)

## Setup Instructions

### 1. Get a Groq API Key

1. Go to https://console.groq.com/
2. Sign up or log in
3. Navigate to API Keys section
4. Create a new API key
5. Copy the key (starts with `gsk_`)

### 2. Configure Backend Environment

Add the API key to your `backend/.env` file:

```env
# LLM API Configuration (Groq)
GROQ_API_KEY=gsk-your-api-key-here

# Optional: Use different model
LLM_MODEL=llama-3.1-70b-versatile

# Available Groq models:
# - llama-3.1-70b-versatile (default, best quality)
# - mixtral-8x7b-32768 (fast, good quality)
# - llama-3.1-8b-instant (fastest)

# Optional: Use different LLM provider
# LLM_API_KEY=your-api-key
# LLM_API_URL=https://api.groq.com/openai/v1/chat/completions
```

### 3. Restart Backend Server

After adding the API key, restart your backend server:

```bash
cd backend
npm run dev
```

### 4. Access the Chat Interface

1. Log in to the platform
2. Navigate to Dashboard
3. Click the "💬 Support Chat" button
4. Or go directly to `/chat` route

## Usage

### Asking Questions

Simply type your question in the chat input and press Enter. Examples:

- "What are Prompt Errors?"
- "How do I identify a critical error?"
- "Explain the difference between Success and Accidental Success"
- "What should I check before marking an error?"
- "Tell me about Section 1 topics"

### Understanding Responses

Each response includes:
- **Answer**: The AI-generated response based on training materials
- **Sources**: Which documents/pages were used (shown as tags)
- **Timestamp**: When the message was sent

### Tips for Best Results

1. **Be Specific**: More specific questions get better answers
   - Good: "What are the key points to check before marking a Prompt Error?"
   - Less effective: "Tell me about errors"

2. **Use Course Terminology**: The assistant understands course-specific terms
   - Use terms like "Error Categorization", "Model Trajectory", "Task Status"

3. **Ask Follow-ups**: The chat maintains conversation context
   - You can ask clarifying questions based on previous answers

## How It Works

### Knowledge Base

The system builds a knowledge base from:
- All page content (`pageContent.ts`)
- Course sections and activities (`courseContent.ts`)
- Quiz questions and answers (`quizzes.ts`)
- Additional documents (onboarding plan, extracted content)

### Search Process

1. **Query Processing**: Your question is analyzed
2. **Semantic Search**: Relevant content chunks are found using keyword matching
3. **Context Building**: Top 5 most relevant chunks are selected
4. **LLM Generation**: The AI generates an answer using the context
5. **Response**: Answer is returned with source citations

### Fallback Mode

If the LLM API is unavailable or not configured:
- The system uses keyword-based search
- Returns relevant content chunks directly
- Still provides helpful information, though less conversational

## API Endpoints

### POST /api/chat

Send a message to the chat assistant.

**Request:**
```json
{
  "message": "What are Prompt Errors?",
  "history": [
    { "role": "user", "content": "Hello" },
    { "role": "assistant", "content": "Hi! How can I help?" }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "response": "Prompt Errors are errors related to...",
  "sources": [
    { "source": "Page 2", "id": "page-2" },
    { "source": "EC Example Library", "id": "section-section1" }
  ],
  "contextUsed": ["Page 2", "EC Example Library"],
  "timestamp": "2024-01-15T10:30:00Z"
}
```

### GET /api/chat/search?q=query

Search the knowledge base directly (for testing/debugging).

## Troubleshooting

### Chat Not Responding

1. **Check API Key**: Ensure `GROQ_API_KEY` is set in `backend/.env`
2. **Check Backend Logs**: Look for error messages
3. **Verify API Key**: Test your API key at https://console.groq.com/
4. **Check Rate Limits**: Groq has generous free tier limits, but check if you've exceeded them

### Responses Not Accurate

1. **Check Knowledge Base**: The system searches through course content
2. **Be More Specific**: Try rephrasing your question
3. **Check Sources**: Look at the source tags to see what content was used

### Fallback Mode Active

If you see less conversational responses:
- The LLM API might not be configured
- Check backend logs for API errors
- Verify your API key is correct

## Cost Considerations

### Groq Pricing (as of 2024)

- **Free Tier**: Generous free tier with high rate limits
- **Paid Tier**: Very affordable pricing
- **Fast Inference**: Groq specializes in fast inference, making it ideal for chat applications
- Average conversation: ~500-1000 tokens per message

### Cost Optimization Tips

1. **Use Free Tier**: Groq's free tier is very generous for most use cases
2. **Limit History**: Only last 10 messages are sent (already implemented)
3. **Monitor Usage**: Check Groq dashboard regularly
4. **Choose Right Model**: 
   - `llama-3.1-70b-versatile` - Best quality
   - `mixtral-8x7b-32768` - Good balance
   - `llama-3.1-8b-instant` - Fastest, good for simple queries

## Security Notes

1. **API Key Security**: Never commit API keys to git
2. **Rate Limiting**: Consider adding rate limiting for production (Groq has built-in rate limits)
3. **Input Validation**: User input is validated before sending to API
4. **Error Handling**: Sensitive errors are not exposed to users
5. **Groq Benefits**: Groq API is fast and has excellent free tier limits

## Future Enhancements

Potential improvements:
- [ ] Vector embeddings for better semantic search
- [ ] Conversation memory in database
- [ ] Admin analytics dashboard
- [ ] Custom fine-tuned model
- [ ] Multi-language support
- [ ] Voice input/output

## Support

If you encounter issues:
1. Check backend logs: `cd backend && npm run dev`
2. Verify environment variables are set correctly
3. Test API key directly with Groq API (use curl or Postman)
4. Check network connectivity
5. Verify Groq API key format (should start with `gsk_`)

For questions about the chat feature, contact your system administrator.
