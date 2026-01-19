# Fix bitsandbytes in Colab

## The Problem
Colab has issues with bitsandbytes - it often needs a runtime restart after installation.

## Solution 1: Install and Restart (Recommended)

**Step 1:** Run this in a cell:
```python
!pip install -U bitsandbytes
```

**Step 2:** **IMPORTANT** - Restart the runtime:
- Go to: **Runtime → Restart runtime**
- Or press: **Ctrl+M .** (period)

**Step 3:** Run your model loading code again

## Solution 2: Load Without Quantization (Quick Fix)

If bitsandbytes keeps failing, modify your model loading code:

**Replace this:**
```python
from transformers import BitsAndBytesConfig

bnb_config = BitsAndBytesConfig(
    load_in_4bit=True,
    bnb_4bit_quant_type="nf4",
    bnb_4bit_compute_dtype=torch.float16,
    bnb_4bit_use_double_quant=True,
)

model = AutoModelForCausalLM.from_pretrained(
    model_name,
    quantization_config=bnb_config,
    device_map="auto",
    token=hf_token
)
```

**With this:**
```python
# Load without quantization (uses more memory but works reliably)
model = AutoModelForCausalLM.from_pretrained(
    model_name,
    device_map="auto",
    torch_dtype=torch.float16,  # Use float16 to save memory
    token=hf_token
)
```

**Note:** This uses more GPU memory (~14GB instead of ~4GB), but it's more reliable in Colab.

## Solution 3: Use Colab-Specific Installation

Run this in a cell before loading the model:

```python
import subprocess
import sys

# Install bitsandbytes with Colab-specific flags
subprocess.check_call([
    sys.executable, "-m", "pip", "install", "-U", 
    "bitsandbytes", "--no-cache-dir"
])

# Restart is still needed!
print("⚠️ IMPORTANT: Restart runtime now!")
print("Runtime → Restart runtime")
```

## Check Your Colab GPU

Make sure you have GPU enabled:
- **Runtime → Change runtime type → GPU (T4)**

## Recommended Approach for Colab

1. **Use Solution 2** (load without quantization) - it's the most reliable
2. Colab T4 GPUs have 15GB VRAM, which is enough for Mistral-7B in float16
3. You'll use ~14GB instead of ~4GB, but it will work without issues

## Quick Fix Code for Your Notebook

Add this cell before model loading:

```python
# Quick fix: Load without quantization (more reliable in Colab)
USE_QUANTIZATION = False  # Set to False to avoid bitsandbytes issues

if USE_QUANTIZATION:
    from transformers import BitsAndBytesConfig
    bnb_config = BitsAndBytesConfig(
        load_in_4bit=True,
        bnb_4bit_quant_type="nf4",
        bnb_4bit_compute_dtype=torch.float16,
        bnb_4bit_use_double_quant=True,
    )
    model = AutoModelForCausalLM.from_pretrained(
        model_name,
        quantization_config=bnb_config,
        device_map="auto",
        token=hf_token
    )
else:
    # Load without quantization (uses more memory but works reliably)
    model = AutoModelForCausalLM.from_pretrained(
        model_name,
        device_map="auto",
        torch_dtype=torch.float16,
        token=hf_token
    )
```
