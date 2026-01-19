# Memory Saving Tips for Colab Training

## The Problem
Mistral-7B in float16 uses ~14GB VRAM, leaving almost no room for training (gradients, optimizer states).

## Solutions (Apply Multiple)

### Solution 1: Enable Gradient Checkpointing (MUST DO)

Add this BEFORE creating the trainer:

```python
# Enable gradient checkpointing (saves ~50% memory)
model.gradient_checkpointing_enable()
```

### Solution 2: Reduce Batch Size

```python
training_args = TrainingArguments(
    per_device_train_batch_size=1,  # Smallest possible
    gradient_accumulation_steps=8,  # Accumulate to simulate larger batch
    ...
)
```

### Solution 3: Use Mixed Precision Training

```python
training_args = TrainingArguments(
    fp16=True,  # Already using float16, but enable fp16 training
    ...
)
```

### Solution 4: Reduce Sequence Length

If your data has long sequences, truncate them:

```python
# When creating dataset, limit max_length
max_length = 512  # Reduce from 2048 or whatever you're using
```

### Solution 5: Use Smaller Model

If still OOM, use a smaller model:

```python
model_name = "TinyLlama/TinyLlama-1.1B-Chat-v1.0"  # Much smaller
# Or
model_name = "meta-llama/Llama-3.2-3B-Instruct"  # Smaller than Mistral-7B
```

### Solution 6: Clear Cache Before Training

```python
import torch
torch.cuda.empty_cache()
```

### Solution 7: Reduce LoRA Rank

```python
lora_config = LoraConfig(
    r=8,  # Reduce from 16 (less memory)
    lora_alpha=16,  # Reduce proportionally
    ...
)
```

## Complete Fixed Training Code

```python
# 1. Enable gradient checkpointing
model.gradient_checkpointing_enable()

# 2. Clear cache
import torch
torch.cuda.empty_cache()

# 3. Training arguments with all memory-saving settings
training_args = TrainingArguments(
    output_dir="./autonex-support-model-final",
    per_device_train_batch_size=1,  # Smallest batch
    gradient_accumulation_steps=4,  # Simulate batch_size=4
    num_train_epochs=3,
    learning_rate=2e-4,
    fp16=True,  # Mixed precision
    gradient_checkpointing=True,
    dataloader_pin_memory=False,
    logging_steps=5,
    save_steps=100,
    save_total_limit=2,
    remove_unused_columns=False,
    report_to="none",
)

# 4. Create trainer
trainer = Trainer(
    model=model,
    args=training_args,
    train_dataset=train_dataset,
    data_collator=data_collator,
)

# 5. Train
trainer.train()
```

## If Still Getting OOM

### Option A: Use TinyLlama (Recommended for Colab)

```python
# Load TinyLlama instead (much smaller)
model_name = "TinyLlama/TinyLlama-1.1B-Chat-v1.0"

model = AutoModelForCausalLM.from_pretrained(
    model_name,
    device_map="auto",
    torch_dtype=torch.float16,
    trust_remote_code=True
)
```

### Option B: Use CPU Offloading

```python
# Offload some layers to CPU
model = AutoModelForCausalLM.from_pretrained(
    model_name,
    device_map="balanced",  # Distributes across GPU/CPU
    torch_dtype=torch.float16,
    max_memory={0: "10GiB", "cpu": "30GiB"},  # Limit GPU usage
)
```

**Note**: CPU offloading makes training slower but uses less GPU memory.

## Recommended Settings for Colab T4

```python
# Model: Mistral-7B
# Batch size: 1
# Gradient accumulation: 4-8
# Gradient checkpointing: Enabled
# FP16: Enabled
# LoRA rank: 8-16

# This should use ~12-13GB VRAM, leaving room for training
```

## Quick Fix (Copy-Paste)

```python
# Add this BEFORE trainer.train()
model.gradient_checkpointing_enable()
torch.cuda.empty_cache()

# Update training args
training_args.per_device_train_batch_size = 1
training_args.gradient_accumulation_steps = 8
training_args.fp16 = True
training_args.gradient_checkpointing = True
training_args.dataloader_pin_memory = False

# Then train
trainer.train()
```
