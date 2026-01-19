# Fix 404 Error - Model Not Found

## The Problem
Getting 404 error means either:
1. **Model doesn't exist** at that URL
2. **Inference API is NOT enabled**
3. **Model hasn't been merged/uploaded yet**

## Step-by-Step Fix

### Step 1: Check if Model Exists
Go to: `https://huggingface.co/YOUR-USERNAME/autonex-support-assistant`

- ✅ **If model page loads**: Model exists, go to Step 2
- ❌ **If 404**: Model doesn't exist, you need to merge and upload first

### Step 2: Enable Inference API

1. On your model page, click **"Deploy"** button (top-right)
2. Select **"Inference API"**
3. Click **"Enable"** or toggle it ON
4. Wait 10-30 seconds

### Step 3: Verify It's Enabled

- Look for **"Inference"** tab on the model page
- Or you should see an inference widget

### Step 4: Test Again

Run the test script:
```bash
python test_merged_model_api.py
```

## If Model Doesn't Exist Yet

You need to merge and upload first:

### In Colab Notebook:

1. **Run the merge/upload cell** (last cell in your notebook)
2. **Wait for upload to complete** (5-10 minutes)
3. **Then enable Inference API** (Step 2 above)

### Manual Merge (if needed):

```python
from peft import PeftModel
from transformers import AutoModelForCausalLM, AutoTokenizer
from huggingface_hub import login

# Login
hf_token = input("Enter your Hugging Face token: ")
login(token=hf_token)

# Load base model
base_model = AutoModelForCausalLM.from_pretrained(
    "TinyLlama/TinyLlama-1.1B-Chat-v1.0",
    torch_dtype=torch.float16,
    device_map="auto"
)

# Load LoRA adapter
peft_model = PeftModel.from_pretrained(base_model, "./autonex-support-model-final")

# Merge
merged_model = peft_model.merge_and_unload()

# Upload
model_repo_name = input("Enter model name (e.g., Sarf014/autonex-support-assistant): ")
merged_model.push_to_hub(model_repo_name, token=hf_token)
tokenizer.push_to_hub(model_repo_name, token=hf_token)

print(f"✅ Uploaded to https://huggingface.co/{model_repo_name}")
```

## Common Issues

### Issue: "Model not found (404)"
**Solution**: 
- Check model URL is correct
- Make sure you ran the merge/upload cell
- Verify model exists on Hugging Face

### Issue: "Inference API not enabled"
**Solution**:
- Go to model page → Deploy → Inference API → Enable
- Wait 10-30 seconds

### Issue: "Model is loading (503)"
**Solution**:
- This is normal for first request
- Wait 30-60 seconds and try again
- Model stays loaded after first request

## Quick Checklist

- [ ] Model exists at: `https://huggingface.co/YOUR-USERNAME/autonex-support-assistant`
- [ ] Inference API is enabled (Deploy → Inference API → Enable)
- [ ] Model is merged (not just LoRA adapter)
- [ ] API token is correct in `backend/.env`
- [ ] Model name matches exactly in `.env`

## Test Without API

If API keeps failing, test locally first:

```python
# In Colab or locally
from peft import PeftModel

model = PeftModel.from_pretrained(base_model, "./autonex-support-model-final")

def ask(question):
    prompt = f"""You are a helpful support assistant for the Autonex Annotation & QC Training platform.

User: {question}

Assistant:"""
    inputs = tokenizer(prompt, return_tensors="pt").to(model.device)
    with torch.no_grad():
        outputs = model.generate(**inputs, max_new_tokens=200, temperature=0.7)
    return tokenizer.decode(outputs[0][inputs['input_ids'].shape[1]:], skip_special_tokens=True)

print(ask("The model gave wrong time in thoughts. What error should I mark?"))
```

This tests the model locally without needing the API.
