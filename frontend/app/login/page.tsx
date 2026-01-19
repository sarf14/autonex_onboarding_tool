'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { login } = useAuthStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Prevent double submission
    if (isLoading) {
      return;
    }
    
    setError('');
    setIsLoading(true);

    try {
      console.log('Login form submitted with:', { email });
      await login(email, password);
      console.log('Login successful, redirecting to dashboard');
      // Wait a bit longer to ensure state is fully updated
      await new Promise(resolve => setTimeout(resolve, 200));
      router.push('/dashboard');
    } catch (err: any) {
      console.error('Login error in form:', err);
      const errorMsg = typeof err === 'string' ? err : err?.message || err?.response?.data?.error || 'Login failed. Please check your credentials.';
      setError(errorMsg);
      setIsLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#000000',
      display: 'flex',
      flexDirection: 'column',
      fontFamily: "'Inter', sans-serif"
    }}>
      {/* Header Bar */}
      <div style={{
        background: '#12121A',
        padding: '20px 40px',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
      }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div style={{
            display: 'inline-block',
            background: '#000000',
            padding: '10px 20px',
            borderRadius: '8px'
          }}>
            <img 
              src="https://autonex-onboard.vercel.app/logo.png" 
              alt="Autonex Logo" 
              style={{
                height: '40px',
                width: 'auto',
                filter: 'brightness(0) invert(1)',
                display: 'block'
              }}
              onError={(e) => {
                // Fallback to text if image fails to load
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
                const parent = target.parentElement;
                if (parent) {
                  parent.innerHTML = '<div style="fontSize: 24px; fontWeight: 900; color: #FFFFFF; textTransform: uppercase; letterSpacing: 2px;">AUTONEX</div>';
                }
              }}
            />
          </div>
        </div>
      </div>
      
      <div style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px'
      }}>
        <div style={{ maxWidth: '1400px', width: '100%', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h1 style={{
            fontSize: '48px',
            fontWeight: 900,
            color: '#FFFFFF',
            marginBottom: '20px',
            lineHeight: '1.2'
          }}>
            <span style={{ color: '#FFFFFF' }}>Welcome to Your </span>
            <span style={{ color: '#007BFF' }}>Onboarding </span>
            <span style={{ color: '#0056B3' }}>Journey</span>
          </h1>
          <p style={{ color: '#A0A0A0', fontSize: '18px', fontWeight: 400 }}>Sign in to access your personalized training dashboard and continue your learning path</p>
        </div>

        {/* Login Form Card */}
        <div style={{
          background: '#12121A',
          padding: '50px',
          borderRadius: '20px',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          transition: 'all 0.4s',
          maxWidth: '500px',
          margin: '0 auto'
        }}>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
            {error && (
              <div style={{
                background: 'rgba(239, 68, 68, 0.2)',
                border: '2px solid #ef4444',
                color: '#ffffff',
                padding: '15px 20px',
                borderRadius: '25px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}>
                <svg style={{ width: '20px', height: '20px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span style={{ fontWeight: 700 }}>{error}</span>
              </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <label htmlFor="email" style={{
                color: '#A0A0A0',
                fontSize: '16px',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}>Email Address</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{
                  width: '100%',
                  padding: '15px 20px',
                  background: '#000000',
                  border: '2px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '12px',
                  color: '#FFFFFF',
                  fontSize: '16px',
                  fontWeight: 500,
                  outline: 'none',
                  transition: 'all 0.3s'
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = '#007BFF';
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                }}
                placeholder="Enter your email"
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <label htmlFor="password" style={{
                color: '#A0A0A0',
                fontSize: '16px',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}>Password</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{
                  width: '100%',
                  padding: '15px 20px',
                  background: '#000000',
                  border: '2px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '12px',
                  color: '#FFFFFF',
                  fontSize: '16px',
                  fontWeight: 500,
                  outline: 'none',
                  transition: 'all 0.3s'
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = '#007BFF';
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                }}
                placeholder="Enter your password"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              style={{
                padding: '18px 45px',
                background: 'linear-gradient(135deg, #007BFF, #0056B3)',
                border: 'none',
                color: '#fff',
                fontWeight: 900,
                fontSize: '18px',
                textTransform: 'uppercase',
                cursor: isLoading ? 'not-allowed' : 'pointer',
                borderRadius: '12px',
                boxShadow: '0 10px 30px rgba(0, 123, 255, 0.3)',
                transition: 'all 0.3s',
                letterSpacing: '1px',
                opacity: isLoading ? 0.5 : 1
              }}
              onMouseEnter={(e) => {
                if (!isLoading) {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 15px 40px rgba(0, 123, 255, 0.5)';
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 123, 255, 0.3)';
              }}
            >
              {isLoading ? 'Signing in...' : 'Sign In →'}
            </button>
          </form>
        </div>
        </div>
      </div>
    </div>
  );
}
