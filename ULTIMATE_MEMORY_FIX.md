# Ultimate Memory Fix for Colab Training

## The Problem
Mistral-7B is **too large** for Colab T4 GPU when training. Even with all optimizations, it uses ~14GB just for the model, leaving no room for gradients.

## Solution: Use a Smaller Model

### Option 1: TinyLlama (Recommended - Fits Easily)

```python
# Replace model loading with TinyLlama
model_name = "TinyLlama/TinyLlama-1.1B-Chat-v1.0"

model = AutoModelForCausalLM.from_pretrained(
    model_name,
    device_map="auto",
    torch_dtype=torch.float16,
    trust_remote_code=True
)

# Smaller LoRA rank
lora_config = LoraConfig(
    r=8,  # Smaller rank
    lora_alpha=16,
    target_modules=["q_proj", "k_proj", "v_proj", "o_proj"],
    lora_dropout=0.05,
    bias="none",
    task_type="CAUSAL_LM"
)
```

**Memory usage**: ~2-3GB (plenty of room for training!)

### Option 2: Llama-3.2-3B (Better Quality, Still Fits)

```python
model_name = "meta-llama/Llama-3.2-3B-Instruct"

# Same loading code...
```

**Memory usage**: ~6-7GB (fits comfortably)

## Complete Fixed Code (Copy-Paste)

### Step 1: Load Smaller Model

```python
from transformers import AutoModelForCausalLM, AutoTokenizer
import torch

# Use TinyLlama (fits easily)
model_name = "TinyLlama/TinyLlama-1.1B-Chat-v1.0"

tokenizer = AutoTokenizer.from_pretrained(model_name)
if tokenizer.pad_token is None:
    tokenizer.pad_token = tokenizer.eos_token

model = AutoModelForCausalLM.from_pretrained(
    model_name,
    device_map="auto",
    torch_dtype=torch.float16,
    trust_remote_code=True
)
```

### Step 2: Setup LoRA

```python
from peft import LoraConfig, get_peft_model

lora_config = LoraConfig(
    r=8,
    lora_alpha=16,
    target_modules=["q_proj", "k_proj", "v_proj", "o_proj"],
    lora_dropout=0.05,
    bias="none",
    task_type="CAUSAL_LM"
)

model = get_peft_model(model, lora_config)
model.gradient_checkpointing_enable()
```

### Step 3: Training with Minimal Memory

```python
from transformers import TrainingArguments, Trainer
import torch

torch.cuda.empty_cache()

training_args = TrainingArguments(
    output_dir="./autonex-support-model-final",
    per_device_train_batch_size=1,
    gradient_accumulation_steps=16,
    num_train_epochs=3,
    learning_rate=2e-4,
    fp16=True,
    gradient_checkpointing=True,
    dataloader_pin_memory=False,
    logging_steps=5,
    save_steps=100,
    save_total_limit=1,
    remove_unused_columns=False,
    report_to="none",
)

trainer = Trainer(
    model=model,
    args=training_args,
    train_dataset=train_dataset,
    data_collator=data_collator,
)

trainer.train()
```

## If You MUST Use Mistral-7B

### Option A: Reduce Sequence Length

```python
# When creating your dataset, use shorter sequences
max_length = 256  # Instead of 512 or 1024
```

### Option B: Use CPU Offloading (Slower but Works)

```python
# Offload some layers to CPU
model = AutoModelForCausalLM.from_pretrained(
    model_name,
    device_map="balanced",  # Distributes across GPU/CPU
    torch_dtype=torch.float16,
    max_memory={0: "8GiB", "cpu": "30GiB"},  # Limit GPU to 8GB
)
```

**Warning**: This makes training much slower but uses less GPU memory.

### Option C: Use DeepSpeed ZeRO (Advanced)

Requires installing DeepSpeed and more complex setup.

## Recommended Approach

**Just use TinyLlama** - it's:
- ✅ Small enough to fit easily (~2GB)
- ✅ Fast to train
- ✅ Still produces good results
- ✅ No memory issues
- ✅ No approval needed

## Model Comparison

| Model | Size | VRAM Usage | Quality | Colab Friendly |
|-------|------|------------|---------|----------------|
| TinyLlama-1.1B | 1.1B | ~2GB | Good | ✅ Perfect |
| Llama-3.2-3B | 3B | ~6GB | Better | ✅ Works |
| Mistral-7B | 7B | ~14GB | Best | ❌ Too large |

## Quick Fix (Copy This)

Replace your model loading cell with:

```python
# Use TinyLlama instead of Mistral-7B
model_name = "TinyLlama/TinyLlama-1.1B-Chat-v1.0"

tokenizer = AutoTokenizer.from_pretrained(model_name)
if tokenizer.pad_token is None:
    tokenizer.pad_token = tokenizer.eos_token

model = AutoModelForCausalLM.from_pretrained(
    model_name,
    device_map="auto",
    torch_dtype=torch.float16,
    trust_remote_code=True
)
```

Then continue with LoRA setup and training as before. This will work!
