# Update .env File for DeepSeek API

Your `.env` file still has Hugging Face configuration. Update it to use DeepSeek API.

## Steps:

1. Open `backend/.env` file

2. Find these lines:
   ```
   LLM_API_URL=https://api-inference.huggingface.co/models/Sarf014/autonex-support-assistant
   LLM_API_KEY=your-huggingface-token
   LLM_MODEL=Sarf014/autonex-support-assistant
   ```

3. Replace them with:
   ```
   LLM_API_URL=https://api.deepseek.com
   LLM_API_KEY=sk-84b78e39161d49e081bb04d0fcc99fd9
   LLM_MODEL=deepseek-chat
   ```

4. Save the file

5. **Restart your backend server** (stop and start it again)

## Complete Example:

```env
# DeepSeek API Configuration
LLM_API_URL=https://api.deepseek.com
LLM_API_KEY=sk-84b78e39161d49e081bb04d0fcc99fd9
LLM_MODEL=deepseek-chat
```

## Verify:

After restarting, check the logs. You should see:
```
[LLM] Using API: https://api.deepseek.com
[LLM] Model: deepseek-chat
[LLM] Provider: DeepSeek
```

If you still see Hugging Face URLs, make sure:
- The `.env` file is in the `backend/` directory
- You restarted the server after making changes
- There are no duplicate `LLM_API_URL` entries in the file
