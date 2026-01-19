# 🚨 Why LoRA Adapters Don't Work with Inference API

## The Problem

You're getting **404 errors** because **Hugging Face Inference API does NOT support LoRA adapters directly**.

LoRA (Low-Rank Adaptation) models are just adapter weights that need to be loaded on top of a base model. The Inference API can't automatically load and merge LoRA adapters - it only works with full, merged models.

## Why This Happens

- Your model (`Sarf014/autonex-support-assistant`) is a **LoRA adapter**
- It only contains adapter weights (~100MB), not a full model
- Inference API expects a complete model that can run independently
- LoRA adapters require special loading code that Inference API doesn't support

## The Solution: Merge LoRA with Base Model

You need to **merge your LoRA adapter with the base model** to create a complete model that Inference API can use.

### Option 1: Merge and Upload (Recommended)

Run the merge script:

```bash
python MERGE_LORA_FOR_INFERENCE.py
```

This will:
1. Load the base model (`mistralai/Mistral-7B-Instruct-v0.2`)
2. Load your LoRA adapter
3. Merge them together
4. Upload the merged model to Hugging Face
5. You can then enable Inference API on the merged model

### Option 2: Manual Merge (If script doesn't work)

```python
from peft import PeftModel
from transformers import AutoModelForCausalLM, AutoTokenizer

# Load base model
base_model = AutoModelForCausalLM.from_pretrained("mistralai/Mistral-7B-Instruct-v0.2")

# Load LoRA adapter
peft_model = PeftModel.from_pretrained(base_model, "./autonex-support-model-final")

# Merge
merged_model = peft_model.merge_and_unload()

# Save and upload
merged_model.push_to_hub("Sarf014/autonex-support-assistant-merged")
```

## After Merging

1. **Upload merged model** to Hugging Face
2. **Enable Inference API** on the merged model (not the adapter)
3. **Update your backend** to use the merged model:
   ```env
   LLM_API_URL=https://huggingface.co/Sarf014/autonex-support-assistant-merged
   LLM_MODEL=Sarf014/autonex-support-assistant-merged
   ```

## Alternative Solutions

### Option A: Use Inference Endpoints (Paid)
- Hugging Face Inference Endpoints support LoRA adapters
- Costs money (~$0.60/hour for GPU)
- Better for production

### Option B: Self-Host with Transformers
- Load model locally with PEFT
- Create your own API endpoint
- Free but requires GPU/server

### Option C: Use Different Deployment
- Replicate (supports LoRA)
- Together AI
- Your own server

## File Sizes

- **LoRA Adapter**: ~100MB (just adapter weights)
- **Merged Model**: ~14GB (full model with adapter merged in)

The merged model is much larger but works with Inference API.

## Quick Fix

Run this now:
```bash
python MERGE_LORA_FOR_INFERENCE.py
```

Then enable Inference API on the merged model, not the adapter!
