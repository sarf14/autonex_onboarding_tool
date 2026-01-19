'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';

export default function Home() {
  const router = useRouter();
  const { user, fetchUser, token } = useAuthStore();
  const [hasChecked, setHasChecked] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      if (hasChecked) return;
      
      setHasChecked(true);
      
      if (token) {
        try {
          await fetchUser();
        } catch (error) {
          // If fetchUser fails, clear token and redirect to login
          console.error('Failed to fetch user:', error);
          localStorage.removeItem('token');
          router.push('/login');
        }
      } else {
        // No token, redirect to login
        router.push('/login');
      }
    };

    checkAuth();
  }, []); // Empty dependency array - only run once

  useEffect(() => {
    if (user) {
      // Redirect based on role
      if (user.roles.includes('ADMIN')) {
        router.push('/admin');
      } else if (user.roles.includes('MENTOR')) {
        router.push('/mentor');
      } else {
        router.push('/dashboard');
      }
    } else if (!token && hasChecked) {
      // Only redirect if we've checked and there's no token
      router.push('/login');
    }
  }, [user, router, token, hasChecked]);

  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#62AADE] mx-auto"></div>
        <p className="mt-4 text-gray-400">Loading...</p>
      </div>
    </div>
  );
}
