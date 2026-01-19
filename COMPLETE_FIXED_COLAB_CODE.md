# Complete Fixed Code for Colab

## The Problem
You're getting `OutOfMemoryError` because:
1. `prepare_model_for_kbit_training` is for quantized models only
2. You're loading without quantization, so you don't need it
3. It tries to convert to float32, doubling memory usage

## The Solution

### Step 1: Load Model (Without Quantization)

```python
from transformers import AutoModelForCausalLM, AutoTokenizer
import torch

model_name = "mistralai/Mistral-7B-Instruct-v0.2"

# Load tokenizer
tokenizer = AutoTokenizer.from_pretrained(model_name)
if tokenizer.pad_token is None:
    tokenizer.pad_token = tokenizer.eos_token

# Load model WITHOUT quantization
model = AutoModelForCausalLM.from_pretrained(
    model_name,
    device_map="auto",
    torch_dtype=torch.float16,
    trust_remote_code=True
)

print("✓ Model loaded")
```

### Step 2: Setup LoRA (WITHOUT prepare_model_for_kbit_training)

```python
from peft import LoraConfig, get_peft_model

# LoRA configuration
lora_config = LoraConfig(
    r=16,
    lora_alpha=32,
    target_modules=["q_proj", "k_proj", "v_proj", "o_proj"],  # Mistral modules
    lora_dropout=0.05,
    bias="none",
    task_type="CAUSAL_LM"
)

# Apply LoRA (NO prepare_model_for_kbit_training!)
model = get_peft_model(model, lora_config)

print("✓ LoRA applied")
```

## Key Changes

❌ **REMOVE THIS:**
```python
model = prepare_model_for_kbit_training(model)  # DON'T USE THIS!
```

✅ **USE THIS INSTEAD:**
```python
model = get_peft_model(model, lora_config)  # Direct LoRA application
```

## Why This Works

- `prepare_model_for_kbit_training` is ONLY for quantized models (4-bit/8-bit)
- Since you're using float16 (not quantization), you don't need it
- It tries to convert to float32, which doubles memory usage
- Direct LoRA application works fine with float16

## Memory Usage

- **With quantization**: ~4GB VRAM
- **Without quantization (float16)**: ~14GB VRAM
- **Colab T4 GPU**: 15GB VRAM (enough for float16)

## Complete Working Code

```python
# 1. Load model
from transformers import AutoModelForCausalLM, AutoTokenizer
import torch

model_name = "mistralai/Mistral-7B-Instruct-v0.2"
tokenizer = AutoTokenizer.from_pretrained(model_name)
if tokenizer.pad_token is None:
    tokenizer.pad_token = tokenizer.eos_token

model = AutoModelForCausalLM.from_pretrained(
    model_name,
    device_map="auto",
    torch_dtype=torch.float16,
    trust_remote_code=True
)

# 2. Setup LoRA (NO prepare_model_for_kbit_training!)
from peft import LoraConfig, get_peft_model

lora_config = LoraConfig(
    r=16,
    lora_alpha=32,
    target_modules=["q_proj", "k_proj", "v_proj", "o_proj"],
    lora_dropout=0.05,
    bias="none",
    task_type="CAUSAL_LM"
)

model = get_peft_model(model, lora_config)
print("✓ Ready for training!")
```

## If You Still Get Out of Memory

1. **Use a smaller model:**
   ```python
   model_name = "TinyLlama/TinyLlama-1.1B-Chat-v1.0"  # Much smaller
   ```

2. **Reduce LoRA rank:**
   ```python
   lora_config = LoraConfig(
       r=8,  # Lower rank = less memory
       ...
   )
   ```

3. **Clear cache before loading:**
   ```python
   import torch
   torch.cuda.empty_cache()
   ```
