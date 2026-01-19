# Fix bitsandbytes ImportError

## Quick Fix

If you're getting this error in Colab or Jupyter:

```
ImportError: Using `bitsandbytes` 4-bit quantization requires the latest version of bitsandbytes: `pip install -U bitsandbytes`
```

## Solution

Run this in a cell **before** loading the model:

```python
!pip install -U bitsandbytes
```

Or if using regular Python:

```bash
pip install -U bitsandbytes
```

## For Colab Specifically

Colab sometimes has issues with bitsandbytes. Try:

```python
# Install bitsandbytes
!pip install -U bitsandbytes

# Restart runtime (important!)
# Runtime → Restart runtime

# Then run your model loading code
```

## Alternative: Load Without Quantization

If bitsandbytes keeps failing, you can load the model without 4-bit quantization (uses more memory):

```python
# Instead of using BitsAndBytesConfig, just load normally:
model = AutoModelForCausalLM.from_pretrained(
    model_name,
    device_map="auto",
    torch_dtype=torch.float16,  # Use float16 instead of 4-bit
    token=hf_token
)
```

**Note**: This uses more GPU memory, so make sure you have enough RAM/VRAM.

## Updated STEP_6

The updated `STEP_6_MODEL_LOADING.py` now automatically installs bitsandbytes if it's missing. Just run it and it should work!
