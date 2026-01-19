# Colab Training Guide - Step by Step

## Quick Start

1. **Open Google Colab**: https://colab.research.google.com/
2. **Upload the notebook**: Upload `fine_tune_model_colab.ipynb`
3. **Enable GPU**: Runtime → Change runtime type → GPU (T4)
4. **Run cells**: Execute each cell in order
5. **Upload documents**: When prompted, upload your training documents
6. **Wait for training**: Takes 30-60 minutes
7. **Deploy**: Upload to Hugging Face and get API key

## Detailed Steps

### Step 1: Setup Colab
- Go to https://colab.research.google.com/
- Click "New Notebook"
- Go to Runtime → Change runtime type → Select "GPU" → Save

### Step 2: Upload Notebook
- Click "File" → "Upload notebook"
- Upload `fine_tune_model_colab.ipynb`

### Step 3: Run Installation Cell
- The first code cell installs all dependencies
- This takes 2-3 minutes

### Step 4: Upload Your Documents
- Run the upload cell
- Click "Choose Files" and select your documents:
  - Files from `C:\Users\Sarfaraz\Downloads\doc`
  - `Head to Head (H2H) Navigator Evals (1).docx`
  - Any other training documents (.docx, .txt, .md)
- Upload multiple files by running the cell multiple times
- Click "Cancel" when done uploading

### Step 5: Process Documents
- The notebook automatically:
  - Loads all documents
  - Extracts Q&A pairs
  - Formats training data

### Step 6: Train Model
- Training takes 30-60 minutes
- You'll see progress logs
- Don't close the browser tab!

### Step 7: Upload to Hugging Face
- Get token from: https://huggingface.co/settings/tokens
- Enter token when prompted
- Enter your Hugging Face username
- Model will be uploaded automatically

### Step 8: Use in Your Backend
After training, update `backend/.env`:
```
LLM_API_URL=https://huggingface.co/YOUR-USERNAME/autonex-support-assistant
LLM_API_KEY=your_huggingface_token
LLM_MODEL=YOUR-USERNAME/autonex-support-assistant
```

**Note**: The backend will automatically convert the model page URL to the router endpoint (`router.huggingface.co`). The old `api-inference.huggingface.co` endpoint is deprecated.

## Troubleshooting

### Out of Memory Error
- Reduce `per_device_train_batch_size` from 2 to 1
- Reduce `max_length` from 2048 to 1024

### Training Too Slow
- Use smaller model: `meta-llama/Llama-3.2-1B-Instruct`
- Reduce `num_train_epochs` from 3 to 2

### Documents Not Loading
- Make sure files are .docx, .txt, or .md
- Check file encoding (should be UTF-8)

### Hugging Face Upload Fails
- Check your token has write permissions
- Make sure model name doesn't already exist

## Expected Results

After training, your model will:
- ✅ Answer questions about error categories
- ✅ Provide direct answers (e.g., "You should mark: Time Misunderstanding")
- ✅ Understand your training materials
- ✅ Work with your RAG system

## Cost

- **Colab Training**: FREE (with GPU)
- **Hugging Face**: FREE tier (30k requests/month)
- **Total Cost**: $0 for moderate usage!

## Next Steps

1. Test the model in Colab
2. Upload to Hugging Face
3. Update backend configuration
4. Restart backend
5. Test chat interface
