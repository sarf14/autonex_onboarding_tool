'use client';

import { useRouter, usePathname } from 'next/navigation';
import { useState } from 'react';

export default function FloatingChatButton() {
  const router = useRouter();
  const pathname = usePathname();
  const [isHovered, setIsHovered] = useState(false);

  // Don't show on quiz pages or chat page itself
  const isQuizPage = pathname?.includes('/quiz');
  const isChatPage = pathname === '/chat';
  
  if (isQuizPage || isChatPage) {
    return null;
  }

  return (
    <button
      onClick={() => router.push('/chat')}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        position: 'fixed',
        bottom: '30px',
        right: '30px',
        width: '70px',
        height: '70px',
        borderRadius: '50%',
        background: isHovered 
          ? 'linear-gradient(135deg, #0056B3, #007BFF)' 
          : 'linear-gradient(135deg, #007BFF, #0056B3)',
        border: 'none',
        color: '#fff',
        fontSize: '32px',
        cursor: 'pointer',
        boxShadow: isHovered
          ? '0 10px 30px rgba(0, 123, 255, 0.6), 0 0 20px rgba(0, 123, 255, 0.4)'
          : '0 5px 20px rgba(0, 123, 255, 0.4)',
        transition: 'all 0.3s ease',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transform: isHovered ? 'scale(1.1) translateY(-5px)' : 'scale(1)',
      }}
      aria-label="Open Support Chat"
      title="Support Chat"
    >
      💬
    </button>
  );
}
