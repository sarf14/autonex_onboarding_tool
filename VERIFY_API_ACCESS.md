# How to Verify Hugging Face API Key Access

This guide will help you ensure your API key has proper access to your model.

## Quick Test

Run the test script:

```bash
python test_hf_api_access.py
```

This will automatically:
1. Check if your API key is valid
2. Test access to your model
3. Verify Inference API is enabled
4. Run a test inference request

## Step-by-Step Verification

### Step 1: Get/Create Your API Token

1. Go to: https://huggingface.co/settings/tokens
2. Click "New token"
3. Name it (e.g., "autonex-api-key")
4. Select **"Read"** permission (minimum required)
5. Click "Generate token"
6. **Copy the token immediately** (you won't see it again!)

### Step 2: Verify Token Format

Your token should:
- Start with `hf_` (e.g., `hf_xxxxxxxxxxxxxxxxxxxxx`)
- Be about 30-40 characters long
- Have "Read" permission at minimum

### Step 3: Check Model Access

#### Option A: Public Model (Recommended)
1. Go to: https://huggingface.co/Sarf014/autonex-support-assistant
2. Check if model is **public** (visible to everyone)
3. If private, click "Settings" → Make it public

#### Option B: Private Model
If you want to keep it private:
1. Go to model settings: https://huggingface.co/Sarf014/autonex-support-assistant/settings
2. Under "Access tokens", add your token
3. Ensure token has "Read" permission

### Step 4: Enable Inference API

1. Go to: https://huggingface.co/Sarf014/autonex-support-assistant
2. Click **"Deploy"** button (top right)
3. Select **"Inference API"**
4. Click **"Enable"** or toggle it ON
5. Wait for confirmation

### Step 5: Test API Access Manually

You can test using curl or Python:

#### Using curl:
```bash
curl https://router.huggingface.co/models/Sarf014/autonex-support-assistant \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{"inputs": "Hello, test message"}'
```

#### Using Python:
```python
import requests

API_URL = "https://router.huggingface.co/models/Sarf014/autonex-support-assistant"
headers = {"Authorization": f"Bearer YOUR_TOKEN_HERE"}

response = requests.post(API_URL, headers=headers, json={
    "inputs": "Hello, test message"
})

print(response.status_code)
print(response.json())
```

**Note**: Hugging Face deprecated `api-inference.huggingface.co`. Always use `router.huggingface.co` instead.

**Expected responses:**
- `200`: ✅ Success! API key works
- `401`: ❌ Invalid token - check your token
- `403`: ❌ No access - check model permissions
- `404`: ❌ Model not found or Inference API not enabled
- `410`: ❌ Using deprecated endpoint - use `router.huggingface.co` instead of `api-inference.huggingface.co`
- `503`: ⚠️ Model loading - wait 30-60 seconds and retry

### Step 6: Update Backend Configuration

Make sure your `backend/.env` file has:

```env
LLM_API_URL=https://huggingface.co/Sarf014/autonex-support-assistant
LLM_API_KEY=hf_your_token_here
LLM_MODEL=Sarf014/autonex-support-assistant
```

**Important Notes:**
- The backend will automatically convert the model page URL to the API endpoint
- Your token should start with `hf_`
- No spaces around the `=` sign in `.env` file

### Step 7: Restart Backend

After updating `.env`:
```bash
# Stop your backend (Ctrl+C)
# Then restart it
cd backend
npm run dev
```

## Troubleshooting

### Error: 401 Unauthorized
**Problem:** Invalid or expired API token

**Solutions:**
1. Verify token at: https://huggingface.co/settings/tokens
2. Create a new token if needed
3. Ensure token has "Read" permission
4. Copy token exactly (no extra spaces)

### Error: 403 Forbidden
**Problem:** Token doesn't have access to the model

**Solutions:**
1. If model is private, add your token in model settings
2. Or make the model public
3. Ensure token has "Read" permission

### Error: 404 Not Found
**Problem:** Model doesn't exist or Inference API not enabled

**Solutions:**
1. Verify model exists: https://huggingface.co/Sarf014/autonex-support-assistant
2. Enable Inference API:
   - Go to model page
   - Click "Deploy" → "Inference API" → Enable
3. Check model name spelling in `.env`

### Error: 503 Service Unavailable
**Problem:** Model is loading (normal for first request)

**Solutions:**
1. Wait 30-60 seconds
2. Retry the request
3. This happens when model hasn't been used recently

### Error: Model Loading Timeout
**Problem:** Model takes too long to load

**Solutions:**
1. Wait 2-3 minutes for first request
2. Keep making requests (they'll be faster after first load)
3. Consider using a smaller model if this persists

## Verification Checklist

- [ ] API token created with "Read" permission
- [ ] Token copied correctly (starts with `hf_`)
- [ ] Model exists and is accessible
- [ ] Inference API is enabled on model page
- [ ] `backend/.env` has correct `LLM_API_URL`
- [ ] `backend/.env` has correct `LLM_API_KEY`
- [ ] `backend/.env` has correct `LLM_MODEL`
- [ ] Backend server restarted after `.env` changes
- [ ] Test script runs successfully (`python test_hf_api_access.py`)

## Still Having Issues?

1. **Check Hugging Face Status**: https://status.huggingface.co/
2. **Review Model Page**: Ensure all files are uploaded correctly
3. **Check Token Permissions**: Go to https://huggingface.co/settings/tokens
4. **Try a Different Token**: Create a new token and test again
5. **Contact Support**: If model is public and API is enabled, contact Hugging Face support

## Quick Reference

- **Get Token**: https://huggingface.co/settings/tokens
- **Model Page**: https://huggingface.co/Sarf014/autonex-support-assistant
- **Enable Inference API**: Model page → Deploy → Inference API → Enable
- **Test Script**: `python test_hf_api_access.py`
