# Chatbot Deployment Guide - Free LLM Options

## 🎯 Recommended: Groq API (Best for Production)

### Why Groq?
- ✅ **Fastest inference** (up to 300 tokens/sec)
- ✅ **Generous free tier**: ~14,400 requests/day
- ✅ **No credit card required** for free tier
- ✅ **Easy API integration**
- ✅ **Production-ready**

### Setup Steps:
1. **Sign up**: https://console.groq.com/
2. **Get API Key**: Dashboard → API Keys → Create API Key
3. **Add to backend**: Set `GROQ_API_KEY` environment variable
4. **Use in code**: Simple REST API calls

### Cost:
- **Free**: 14,400 requests/day
- **Paid**: $0.27 per 1M tokens (if you exceed free tier)

---

## Option 2: Hugging Face Inference API

### Pros:
- ✅ Multiple model options
- ✅ Good for experimentation
- ✅ Free tier available

### Cons:
- ⚠️ Limited free tier (~1,000 requests/month)
- ⚠️ Slower than Groq

### Setup:
1. Sign up: https://huggingface.co/
2. Get token: Settings → Access Tokens
3. Use Inference API or Transformers library

---

## Option 3: Together AI

### Pros:
- ✅ $25 free credit/month
- ✅ Multiple models (Llama, Mistral, Mixtral)
- ✅ Good performance

### Cons:
- ⚠️ Requires credit card (but won't charge if you stay within free tier)
- ⚠️ Credit expires monthly

### Setup:
1. Sign up: https://together.ai/
2. Get API key from dashboard
3. Use REST API

---

## Option 4: Ollama (Self-Hosted)

### Pros:
- ✅ **Completely free** (no API limits)
- ✅ **Full control** over model
- ✅ **Privacy** (data stays on your server)
- ✅ **No external API calls**

### Cons:
- ⚠️ Requires server/VPS hosting
- ⚠️ More setup complexity
- ⚠️ Need to manage server resources

### Deployment Options:
1. **Railway** (Free tier: $5 credit/month)
   - Deploy Ollama container
   - Auto-scales
   - Easy setup

2. **Render** (Free tier available)
   - Deploy as web service
   - May need paid tier for GPU

3. **Fly.io** (Free tier: 3 VMs)
   - Good for containers
   - Global deployment

### Setup Steps:
1. Install Ollama on server
2. Pull model: `ollama pull llama3.1:8b`
3. Expose API endpoint
4. Use in backend

---

## 🏆 Final Recommendation

**For Quick Start**: Use **Groq API**
- Fastest to implement
- Best free tier
- Production-ready
- No server management needed

**For Privacy/Control**: Use **Ollama on Railway**
- Complete control
- No API limits
- Data privacy
- Free tier available

---

## Implementation Plan

### Phase 1: RAG Setup (Retrieval-Augmented Generation)
1. **Vector Database**: Use Supabase's built-in vector search (pgvector)
   - Store course content as embeddings
   - Fast semantic search

2. **Content Indexing**:
   - Convert `pageContent.ts` to embeddings
   - Store in Supabase `documents` table

3. **Query Flow**:
   - User asks question
   - Search relevant content chunks
   - Send context + question to LLM
   - Return answer

### Phase 2: Backend API
- Create `/api/chat` endpoint
- Handle RAG retrieval
- Call LLM API (Groq/Ollama/etc.)
- Return response

### Phase 3: Frontend UI
- Chat interface component
- Message history
- Loading states
- Error handling

---

## Next Steps

1. Choose your LLM provider (recommend Groq)
2. Set up API key
3. Implement RAG system
4. Create chat API endpoint
5. Build frontend chat UI
6. Test and deploy

---

## Environment Variables Needed

```env
# For Groq
GROQ_API_KEY=your_groq_api_key

# For Ollama (if self-hosting)
OLLAMA_API_URL=http://localhost:11434  # or your server URL

# For Hugging Face
HUGGINGFACE_API_KEY=your_hf_token

# For Together AI
TOGETHER_API_KEY=your_together_key
```
