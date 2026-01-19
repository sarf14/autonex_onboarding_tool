# 🚨 ACTION REQUIRED: Enable Inference API

Your model exists but the **Inference API is NOT enabled**. That's why you're getting 404 errors.

## Quick Fix (3 Steps):

### Step 1: Open Your Model Page
Go to: **https://huggingface.co/Sarf014/autonex-support-assistant**

### Step 2: Enable Inference API
1. Look for the **"Deploy"** button (usually top-right area)
2. Click **"Deploy"**
3. In the dropdown, click **"Inference API"**
4. Toggle it **ON** or click **"Enable"**

### Step 3: Verify It's Enabled
- You should see an "Inference" tab or widget on the model page
- Or run: `python simple_test.py` - should work after enabling

## If You Can't Find "Deploy" Button:

### Alternative Method 1: Via Settings
1. Go to: https://huggingface.co/Sarf014/autonex-support-assistant/settings
2. Look for **"Inference API"** in the left sidebar
3. Click on it
4. Enable the toggle

### Alternative Method 2: Direct URL
Try: https://huggingface.co/Sarf014/autonex-support-assistant/settings/inference

## After Enabling:

1. **Wait 10-30 seconds** for the API to activate
2. **First request will be slow** (30-60 seconds) - model needs to load
3. **Subsequent requests** will be fast (1-5 seconds)

## Test It:

```bash
python simple_test.py
```

**Expected results:**
- ✅ **200**: Success! API is working
- ⚠️ **503**: Model is loading (wait 30-60 seconds, then retry)
- ❌ **404**: Still not enabled (check again)
- ❌ **401**: Invalid token (check your LLM_API_KEY)

## Troubleshooting:

### "Deploy button not visible"
- Make sure you're logged in
- Make sure you're the model owner
- Try refreshing the page
- Check if model is public (Settings → General → Make public)

### "Inference API option grayed out"
- Model might need to be public first
- Go to Settings → General → Make model public
- Then try enabling Inference API again

### "Still getting 404 after enabling"
- Wait 30-60 seconds
- Refresh the model page
- Check if you see "Inference" tab/widget
- Try the test script again

## Visual Guide:

```
Model Page Layout:
┌─────────────────────────────────────────────┐
│  [Files] [Community] [Deploy ▼] [Settings]│  ← Click here
│                    │                        │
│                    ├─ Inference API  ← Click
│                    ├─ Inference Endpoints  │
│                    └─ ...                   │
└─────────────────────────────────────────────┘
```

## Need Help?

If you're stuck:
1. Take a screenshot of your model page
2. Check if you see "Deploy" button
3. Check if model is public
4. Verify you're logged in as the model owner
