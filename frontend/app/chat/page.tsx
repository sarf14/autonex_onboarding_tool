'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  sources?: Array<{ source: string; id: string }>;
  timestamp: string;
}

export default function ChatPage() {
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [showTemplates, setShowTemplates] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Template questions to help users get started - Only questions that work well
  const templateQuestions = [
    {
      category: 'Basic Concepts',
      questions: [
        'What is Trajectory Status?',
        'What is a Critical Error?',
      ],
    },
    {
      category: 'Error Types',
      questions: [
        'What is Dissatisfactory Output?',
        'What is UI Hallucination?',
        'What is Time Misunderstanding?',
      ],
    },
    {
      category: 'Real-Time Scenarios',
      questions: [
        'The model made an error in step 5 but final output is correct. What should I mark the trajectory?',
        'The model hallucinated a button that doesn\'t exist. What error should I mark?',
        'The model gave wrong time in thoughts. What error should I mark?',
      ],
    },
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    // Add welcome message
    setMessages([
      {
        role: 'assistant',
        content: "Hi! 👋 I'm your support assistant for the Autonex Annotation & QC Training platform. I can help you understand the course material, answer questions about annotation processes, error categorization, and H2H review. What would you like to know?",
        timestamp: new Date().toISOString(),
      },
    ]);
  }, []);

  const handleTemplateClick = async (question: string) => {
    setShowTemplates(false);
    
    // Create user message
    const userMessage: Message = {
      role: 'user',
      content: question,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);
    setError('');

    try {
      // Build conversation history
      const history = messages.map((msg) => ({
        role: msg.role,
        content: msg.content,
      }));

      const response = await api.post('/chat', {
        message: question,
        history,
      });

      if (response.data && response.data.response) {
        const assistantMessage: Message = {
          role: 'assistant',
          content: response.data.response,
          sources: response.data.sources,
          timestamp: new Date().toISOString(),
        };

        setMessages((prev) => [...prev, assistantMessage]);
      } else {
        throw new Error('Invalid response format from server');
      }
    } catch (err: any) {
      console.error('Chat error:', err);
      const errorMsg = err.response?.data?.error || err.response?.data?.message || err.message || 'Failed to send message. Please try again.';
      setError(errorMsg);
      
      const errorMessage: Message = {
        role: 'assistant',
        content: `I apologize, but I'm having trouble processing your request right now. ${errorMsg.includes('Network') ? 'Please check if the backend server is running.' : 'Please try again in a moment.'}`,
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      role: 'user',
      content: input.trim(),
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setShowTemplates(false); // Hide templates once user starts chatting
    setIsLoading(true);
    setError('');

    try {
      // Build conversation history
      const history = messages.map((msg) => ({
        role: msg.role,
        content: msg.content,
      }));

      const response = await api.post('/chat', {
        message: userMessage.content,
        history,
      });

      if (response.data && response.data.response) {
        const assistantMessage: Message = {
          role: 'assistant',
          content: response.data.response,
          sources: response.data.sources,
          timestamp: new Date().toISOString(),
        };

        setMessages((prev) => [...prev, assistantMessage]);
      } else {
        throw new Error('Invalid response format from server');
      }
    } catch (err: any) {
      console.error('Chat error:', err);
      const errorMsg = err.response?.data?.error || err.response?.data?.message || err.message || 'Failed to send message. Please try again.';
      setError(errorMsg);
      
      const errorMessage: Message = {
        role: 'assistant',
        content: `I apologize, but I'm having trouble processing your request right now. ${errorMsg.includes('Network') ? 'Please check if the backend server is running.' : 'Please try again in a moment.'}`,
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend(e);
    }
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  };

  return (
    <div className="h-screen flex flex-col" style={{ background: '#000000' }}>
      {/* Header - Dark theme */}
      <div style={{ background: '#12121A', padding: '20px 40px', borderBottom: '1px solid rgba(255, 255, 255, 0.1)' }}>
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, #007BFF, #0056B3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px' }}>
              💬
            </div>
            <div>
              <h1 style={{ fontSize: '18px', fontWeight: 700, color: '#FFFFFF' }}>Support Assistant</h1>
              <p style={{ fontSize: '12px', color: '#A0A0A0' }}>Autonex Training Platform</p>
            </div>
          </div>
          <button
            onClick={() => router.push('/dashboard')}
            style={{
              padding: '10px 24px',
              background: 'linear-gradient(135deg, #007BFF, #0056B3)',
              border: 'none',
              color: '#fff',
              fontWeight: 600,
              cursor: 'pointer',
              borderRadius: '12px',
              fontSize: '14px',
              transition: 'all 0.3s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 5px 15px rgba(0, 123, 255, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            ← Return to Dashboard
          </button>
        </div>
      </div>

      {/* Messages Area - Dark theme */}
      <div className="flex-1 overflow-y-auto px-2 py-4" style={{ background: '#000000' }}>
        <div className="max-w-4xl mx-auto space-y-2">
          {/* Template Questions - Show only when chat just started */}
          {showTemplates && messages.length === 1 && (
            <div className="mb-4 px-2">
              <div style={{ background: '#12121A', borderRadius: '12px', padding: '20px', border: '1px solid rgba(255, 255, 255, 0.1)' }}>
                <p style={{ fontSize: '14px', fontWeight: 600, color: '#FFFFFF', marginBottom: '15px' }}>💡 Try asking:</p>
                <div className="space-y-3">
                  {templateQuestions.map((category, catIdx) => (
                    <div key={catIdx}>
                      <p style={{ fontSize: '12px', fontWeight: 500, color: '#A0A0A0', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '1px' }}>
                        {category.category}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {category.questions.map((question, qIdx) => (
                          <button
                            key={qIdx}
                            onClick={() => handleTemplateClick(question)}
                            style={{
                              fontSize: '12px',
                              background: 'rgba(0, 123, 255, 0.1)',
                              color: '#007BFF',
                              padding: '8px 16px',
                              borderRadius: '20px',
                              border: '1px solid rgba(0, 123, 255, 0.2)',
                              cursor: 'pointer',
                              transition: 'all 0.3s'
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.background = 'rgba(0, 123, 255, 0.2)';
                              e.currentTarget.style.borderColor = '#007BFF';
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.background = 'rgba(0, 123, 255, 0.1)';
                              e.currentTarget.style.borderColor = 'rgba(0, 123, 255, 0.2)';
                            }}
                          >
                            {question}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <p style={{ fontSize: '12px', color: '#A0A0A0', marginTop: '15px', fontStyle: 'italic' }}>
                  💬 You can ask in any language or use your own words - I'll understand!
                </p>
              </div>
            </div>
          )}

          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}
            >
              <div
                className={`max-w-[75%] sm:max-w-[65%] rounded-lg px-3 py-2 ${
                  message.role === 'user'
                    ? 'rounded-tr-none'
                    : 'rounded-tl-none'
                }`}
                style={{
                  background: message.role === 'user'
                    ? 'linear-gradient(135deg, #007BFF, #0056B3)'
                    : '#12121A',
                  color: '#FFFFFF',
                  border: message.role === 'user' ? 'none' : '1px solid rgba(255, 255, 255, 0.1)',
                  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.3)',
                }}
              >
                <div className="whitespace-pre-wrap break-words text-sm leading-relaxed" style={{ color: '#FFFFFF' }}>
                  {message.content}
                </div>
                
                {message.sources && message.sources.length > 0 && (
                  <div className="mt-2 pt-2" style={{ borderTop: '1px solid rgba(255, 255, 255, 0.1)' }}>
                    <p style={{ fontSize: '12px', color: '#A0A0A0', marginBottom: '5px', fontWeight: 600 }}>📚 Sources:</p>
                    <div className="flex flex-wrap gap-1">
                      {message.sources.slice(0, 3).map((source, idx) => (
                        <span
                          key={idx}
                          style={{
                            fontSize: '12px',
                            background: 'rgba(0, 123, 255, 0.2)',
                            color: '#007BFF',
                            padding: '4px 10px',
                            borderRadius: '12px',
                            border: '1px solid rgba(0, 123, 255, 0.3)'
                          }}
                        >
                          {source.source}
                        </span>
                      ))}
                      {message.sources.length > 3 && (
                        <span style={{ fontSize: '12px', color: '#A0A0A0' }}>+{message.sources.length - 3} more</span>
                      )}
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-end gap-1 mt-1">
                  <span style={{ fontSize: '12px', color: message.role === 'user' ? 'rgba(255, 255, 255, 0.7)' : '#A0A0A0' }}>
                    {formatTime(message.timestamp)}
                  </span>
                  {message.role === 'user' && (
                    <span style={{ fontSize: '12px', color: 'rgba(255, 255, 255, 0.5)' }}>✓✓</span>
                  )}
                </div>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div style={{ background: '#12121A', borderRadius: '12px', padding: '12px 16px', borderTopLeftRadius: '0', border: '1px solid rgba(255, 255, 255, 0.1)', maxWidth: '75%' }}>
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 rounded-full animate-bounce" style={{ background: '#007BFF' }}></div>
                  <div className="w-2 h-2 rounded-full animate-bounce" style={{ background: '#007BFF', animationDelay: '0.2s' }}></div>
                  <div className="w-2 h-2 rounded-full animate-bounce" style={{ background: '#007BFF', animationDelay: '0.4s' }}></div>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Error message */}
      {error && (
        <div style={{ padding: '12px 16px', background: 'rgba(220, 38, 38, 0.1)', borderTop: '1px solid rgba(220, 38, 38, 0.2)' }}>
          <div className="max-w-4xl mx-auto">
            <div style={{ color: '#ef4444', fontSize: '14px' }}>{error}</div>
          </div>
        </div>
      )}

      {/* Input Area - Dark theme */}
      <div style={{ background: '#12121A', borderTop: '1px solid rgba(255, 255, 255, 0.1)', padding: '16px' }}>
        <div className="max-w-4xl mx-auto">
          <form onSubmit={handleSend} className="flex items-end gap-2">
            <div style={{ flex: 1, background: '#000000', borderRadius: '12px', padding: '12px 16px', display: 'flex', alignItems: 'center', border: '2px solid rgba(255, 255, 255, 0.1)', transition: 'all 0.3s' }}
                 onFocus={(e) => {
                   e.currentTarget.style.borderColor = '#007BFF';
                   e.currentTarget.style.boxShadow = '0 0 0 3px rgba(0, 123, 255, 0.1)';
                 }}
                 onBlur={(e) => {
                   e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                   e.currentTarget.style.boxShadow = 'none';
                 }}
            >
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  e.target.style.height = 'auto';
                  e.target.style.height = `${Math.min(e.target.scrollHeight, 120)}px`;
                }}
                onKeyDown={handleKeyDown}
                placeholder="Type a message..."
                style={{
                  flex: 1,
                  background: 'transparent',
                  color: '#FFFFFF',
                  resize: 'none',
                  outline: 'none',
                  fontSize: '14px',
                  minHeight: '24px',
                  maxHeight: '120px',
                  border: 'none'
                }}
                rows={1}
                disabled={isLoading}
              />
            </div>
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              style={{
                background: (!input.trim() || isLoading) ? '#9ca3af' : 'linear-gradient(135deg, #007BFF, #0056B3)',
                color: '#fff',
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: 'none',
                cursor: (!input.trim() || isLoading) ? 'not-allowed' : 'pointer',
                transition: 'all 0.3s',
                boxShadow: (!input.trim() || isLoading) ? 'none' : '0 4px 12px rgba(0, 123, 255, 0.3)'
              }}
              onMouseEnter={(e) => {
                if (input.trim() && !isLoading) {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 6px 16px rgba(0, 123, 255, 0.4)';
                }
              }}
              onMouseLeave={(e) => {
                if (input.trim() && !isLoading) {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 123, 255, 0.3)';
                }
              }}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </form>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}
