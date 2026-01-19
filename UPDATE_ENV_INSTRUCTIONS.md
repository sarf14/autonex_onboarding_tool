# Update Backend .env File

## Add these lines to `backend/.env`:

```
LLM_API_URL=https://api.deepseek.com/chat/completions
LLM_API_KEY=your-deepseek-api-key-here
LLM_MODEL=deepseek-chat
```

## Full .env file should look like:

```
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key-here
SUPABASE_ANON_KEY=your-supabase-anon-key-here

# DeepSeek API Configuration
LLM_API_URL=https://api.deepseek.com/chat/completions
LLM_API_KEY=your-deepseek-api-key-here
LLM_MODEL=deepseek-chat
```

## After updating:
1. Restart the backend server
2. Test the chat interface
