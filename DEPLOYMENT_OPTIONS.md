# Deployment Options for Your Fine-Tuned Model

## Option 1: Hugging Face Inference API (Recommended - Free Tier Available)

### Steps:
1. **Fine-tune your model on Colab** (free GPU)
2. **Upload to Hugging Face**:
   ```python
   # In Colab, after training:
   from transformers import AutoModelForCausalLM, AutoTokenizer
   
   model.push_to_hub("your-username/your-model-name")
   tokenizer.push_to_hub("your-username/your-model-name")
   ```
3. **Deploy on Hugging Face**:
   - Go to your model page on Hugging Face
   - Click "Deploy" → "Inference API"
   - Enable the API
4. **Get API Key**:
   - Go to https://huggingface.co/settings/tokens
   - Create a new token
5. **Update Backend**:
   ```env
   LLM_API_URL=https://router.huggingface.co/models/your-username/your-model-name
   LLM_API_KEY=your-hf-token
   ```
   **Note**: Hugging Face deprecated `api-inference.huggingface.co`. Use `router.huggingface.co` instead.

**Free Tier**: 30,000 requests/month
**Cost**: Free for light usage, then pay-as-you-go

---

## Option 2: Replicate (Easy Deployment)

### Steps:
1. **Fine-tune on Colab**
2. **Upload model to Hugging Face** (or other model hub)
3. **Deploy on Replicate**:
   - Go to https://replicate.com
   - Create a new model
   - Point to your Hugging Face model
4. **Get API Key**:
   - Replicate provides API keys automatically
5. **Update Backend**:
   ```env
   LLM_API_URL=https://api.replicate.com/v1/predictions
   LLM_API_KEY=your-replicate-token
   ```

**Free Tier**: Limited free credits
**Cost**: Pay per request after free tier

---

## Option 3: Google Colab + ngrok (Temporary Solution)

### Steps:
1. **Fine-tune on Colab**
2. **Create API endpoint in Colab**:
   ```python
   from flask import Flask, request, jsonify
   import torch
   
   app = Flask(__name__)
   model = # your loaded model
   
   @app.route('/predict', methods=['POST'])
   def predict():
       data = request.json
       # Run inference
       result = model.generate(...)
       return jsonify({'result': result})
   
   app.run(port=5000)
   ```
3. **Expose with ngrok**:
   ```bash
   !pip install pyngrok
   from pyngrok import ngrok
   public_url = ngrok.connect(5000)
   print(f"API URL: {public_url}")
   ```

**Limitations**: 
- Colab sessions timeout after inactivity
- Not suitable for production
- Good for testing only

---

## Option 4: Self-Hosted Server (Full Control)

### Steps:
1. **Fine-tune on Colab**
2. **Export model** (save weights)
3. **Deploy on cloud** (AWS/GCP/Azure):
   - Rent GPU instance
   - Install dependencies
   - Deploy model
   - Create API endpoint
4. **Use your own API**

**Cost**: $0.50-$5/hour for GPU instances
**Best for**: Production, high traffic

---

## Recommended Approach for Your Use Case

**Best Option**: **Hugging Face Inference API**

**Why?**
- ✅ Free tier (30k requests/month)
- ✅ Easy deployment
- ✅ Reliable infrastructure
- ✅ No server management
- ✅ Scales automatically

**Steps Summary**:
1. Fine-tune Llama/Mistral on Colab with your training materials
2. Upload to Hugging Face
3. Enable Inference API
4. Get API token
5. Update backend `.env`:
   ```
   LLM_API_URL=https://huggingface.co/your-username/your-model-name
   LLM_API_KEY=hf_your_token_here
   LLM_MODEL=your-username/your-model-name
   ```
   **Note**: The backend will automatically convert the model page URL to `router.huggingface.co`. The old `api-inference.huggingface.co` endpoint is deprecated.

---

## Fine-Tuning Guide (Quick Start)

### On Colab:
```python
!pip install transformers datasets accelerate peft bitsandbytes

from transformers import AutoModelForCausalLM, AutoTokenizer, TrainingArguments, Trainer
from datasets import load_dataset
from peft import LoraConfig, get_peft_model

# Load base model
model_name = "meta-llama/Llama-3.2-3B-Instruct"
model = AutoModelForCausalLM.from_pretrained(model_name)
tokenizer = AutoTokenizer.from_pretrained(model_name)

# Prepare your training data (your documents)
# Format: {"text": "question: What is X? answer: Y"}

# Fine-tune with LoRA (efficient)
lora_config = LoraConfig(...)
model = get_peft_model(model, lora_config)

# Train
trainer = Trainer(model=model, ...)
trainer.train()

# Save and upload
model.push_to_hub("your-username/autonex-support-model")
```

---

## Cost Comparison

| Option | Free Tier | After Free Tier | Best For |
|--------|-----------|-----------------|----------|
| Hugging Face | 30k req/month | $0.0001/req | Production |
| Replicate | Limited credits | $0.0025/req | Quick deploy |
| Ollama (local) | Unlimited | Free | Development |
| Self-hosted | N/A | $0.50-5/hr | High traffic |

---

## Next Steps

1. **For now**: Use Ollama locally (completely free, unlimited)
2. **Later**: Fine-tune on Colab → Deploy to Hugging Face
3. **Production**: Use Hugging Face Inference API or self-host
