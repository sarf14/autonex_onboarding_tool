import express from 'express';
import cors from 'cors';
import { config } from './config/env';
import { supabase } from './config/database';

const app = express();

// CORS Configuration
const corsOptions = {
  origin: function (origin: string | undefined, callback: (err: Error | null, allow?: boolean) => void) {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    
    const allowedOrigins = [
      config.frontendUrl,
      'http://localhost:3000',
      'http://127.0.0.1:3000'
    ];
    
    if (allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(null, true); // Allow all for now
    }
  },
  credentials: true,
  optionsSuccessStatus: 200,
};

// Middleware
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Import routes
import authRoutes from './routes/auth';
import userRoutes from './routes/users';
import progressRoutes from './routes/progress';
import mentorRoutes from './routes/mentors';
import mentorDashboardRoutes from './routes/mentor';
import adminRoutes from './routes/admin';
import quizRoutes from './routes/quizzes';
import taskRoutes from './routes/tasks';
import contentRoutes from './routes/content';
import chatRoutes from './routes/chat';
import { chatCleanupService } from './services/chatCleanup';

// Health check endpoint
app.get('/api/health', async (req, res) => {
  try {
    // Check database connection
    const { error } = await supabase.from('users').select('id').limit(1);
    res.json({ 
      status: 'ok', 
      message: 'Onboarding API is running',
      database: error ? 'disconnected' : 'connected',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(503).json({ 
      status: 'error', 
      message: 'Database connection failed',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// LLM API test endpoint
app.get('/api/llm/test', async (req, res) => {
  try {
    const { llm } = config;
    const apiKey = llm?.apiKey;
    const apiUrl = llm?.apiUrl;
    const model = llm?.model;

    // Check configuration
    if (!apiUrl) {
      return res.status(400).json({
        status: 'error',
        message: 'LLM_API_URL is not configured',
        config: { apiUrl: null, hasApiKey: !!apiKey, model }
      });
    }

    if (!apiKey && !apiUrl.includes('localhost') && !apiUrl.includes('127.0.0.1')) {
      return res.status(400).json({
        status: 'error',
        message: 'LLM_API_KEY is not configured',
        config: { apiUrl, hasApiKey: false, model }
      });
    }

    // Test API access - OpenAI-compatible format (DeepSeek, OpenAI, etc.)
    const isOllama = apiUrl.includes('localhost') || apiUrl.includes('127.0.0.1') || apiUrl.includes('ollama');
    
    const testPayload = {
      model: model || 'deepseek-chat',
      messages: [
        { role: 'user', content: 'Hello, this is a test message.' }
      ],
      temperature: 0.7,
      max_tokens: 20,
    };

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (apiKey && !isOllama) {
      headers['Authorization'] = `Bearer ${apiKey}`;
    }

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify(testPayload),
    });

    const responseText = await response.text();
    let responseData: any;
    try {
      responseData = JSON.parse(responseText);
    } catch {
      responseData = { raw: responseText };
    }

    if (response.ok) {
      res.json({
        status: 'success',
        message: 'LLM API is accessible',
        config: {
          apiUrl: apiUrl,
          model,
          hasApiKey: !!apiKey,
          apiKeyPrefix: apiKey ? `${apiKey.substring(0, 10)}...` : 'none'
        },
        test: {
          statusCode: response.status,
          response: responseData
        }
      });
    } else {
      res.status(response.status).json({
        status: 'error',
        message: `LLM API returned error: ${response.status}`,
        config: {
          apiUrl: apiUrl,
          model,
          hasApiKey: !!apiKey,
          apiKeyPrefix: apiKey ? `${apiKey.substring(0, 10)}...` : 'none'
        },
        error: {
          statusCode: response.status,
          statusText: response.statusText,
          response: responseData
        },
        troubleshooting: {
          401: 'Invalid API key. Check your LLM_API_KEY in .env',
          403: 'API key lacks permission. Ensure token has access to the model.',
          404: 'Model not found or Inference API not enabled. Enable it on the model page.',
          503: 'Model is loading. Wait 30-60 seconds and try again.'
        }
      });
    }
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Failed to test LLM API',
      error: error instanceof Error ? error.message : 'Unknown error',
      config: {
        apiUrl: config.llm?.apiUrl,
        model: config.llm?.model,
        hasApiKey: !!config.llm?.apiKey
      }
    });
  }
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/progress', progressRoutes);
app.use('/api/mentors', mentorRoutes);
app.use('/api/mentor', mentorDashboardRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/quizzes', quizRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/content', contentRoutes);
app.use('/api/chat', chatRoutes);

// Start server
const server = app.listen(config.port, () => {
  console.log(`🚀 Server running on port ${config.port}`);
  console.log(`📊 Environment: ${config.nodeEnv}`);
  console.log(`🌐 Frontend URL: ${config.frontendUrl}`);
  
  // Start chat cleanup service
  chatCleanupService.start();
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  chatCleanupService.stop();
  server.close(() => {
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('SIGINT signal received: closing HTTP server');
  chatCleanupService.stop();
  server.close(() => {
    process.exit(0);
  });
});

export default app;
