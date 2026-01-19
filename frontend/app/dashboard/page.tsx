'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import api from '@/lib/api';

interface Section {
  id: string;
  title: string;
  description: string;
  estimatedDuration: string;
  hasQuiz: boolean;
}

interface SectionProgress {
  section: string;
  status: string;
  sectionProgress: number;
  quizScore?: number;
  activitiesCompleted: number;
  activitiesTotal: number;
}

export default function DashboardPage() {
  const router = useRouter();
  const { user, token, logout, fetchUser } = useAuthStore();
  const [sections, setSections] = useState<Section[]>([]);
  const [sectionProgress, setSectionProgress] = useState<SectionProgress[]>([]);
  const [overallProgress, setOverallProgress] = useState(0);
  const [currentSection, setCurrentSection] = useState(1);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!token) {
      router.push('/login');
      return;
    }
    
    const loadDashboard = async () => {
      setIsLoading(true);
      try {
        // Only fetch user if not already loaded (e.g., after login, user is already set)
        if (!user) {
          try {
            await fetchUser();
          } catch (fetchError: any) {
            // Only redirect if token is invalid
            if (fetchError?.response?.status === 401) {
              router.push('/login');
              return;
            }
          }
        }
        
        // Fetch sections and progress in parallel (no delay needed)
        await Promise.all([
          fetchSections(),
          fetchProgress()
        ]);
      } catch (error) {
        console.error('Error loading dashboard:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    loadDashboard();
  }, [token]); // Only depend on token - user will be set by login or fetchUser

  const fetchSections = async () => {
    try {
      const response = await api.get('/content/sections');
      setSections(response.data.sections || []);
    } catch (error: any) {
      // Silently handle errors - don't spam console
    }
  };

  const fetchProgress = async () => {
    try {
      const response = await api.get('/progress/me');
      setSectionProgress(response.data.progress || []);
      setOverallProgress(response.data.overallProgress || 0);
      setCurrentSection(response.data.currentSection || 1);
    } catch (error: any) {
      // Silently handle errors - don't spam console
    }
  };

  // Show loading while fetching data or if no user yet (but allow brief moment for state update)
  if (isLoading || (!user && token)) {
    return (
      <div style={{
        minHeight: '100vh',
        background: '#000000',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: "'Inter', sans-serif"
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: '64px',
            height: '64px',
            border: '4px solid rgba(255, 255, 255, 0.3)',
            borderTopColor: '#ffffff',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 20px'
          }}></div>
          <p style={{ color: '#ffffff', fontSize: '20px', fontWeight: 700 }}>Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  // Map progress data - handle both day-based and section-based progress
  const mappedProgress = (sectionProgress || []).map((p: any) => {
    // If progress uses 'day', map it to section
    const section = p.section || p.day || 1;
    return { ...p, section };
  }).filter((p: any) => p.section <= 4); // Only show sections 1-4

  const completedSections = mappedProgress.filter((p: any) => p.status === 'COMPLETED').length;
  const inProgressSections = mappedProgress.filter((p: any) => p.status === 'IN_PROGRESS').length;
  const totalSections = 4;
  const remainingSections = totalSections - completedSections - inProgressSections;
  const currentSectionNum = mappedProgress.find((p: any) => p.status === 'IN_PROGRESS')?.section || currentSection;
  const isAdmin = user?.roles?.includes('ADMIN');
  const isMentor = user?.roles?.includes('MENTOR');

  return (
    <div style={{
      minHeight: '100vh',
      background: '#000000',
      fontFamily: "'Inter', sans-serif",
      color: '#ffffff'
    }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '40px' }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '25px 40px',
          background: 'rgba(255, 255, 255, 0.95)',
          borderRadius: '25px',
          marginBottom: '40px',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <img 
              src="https://autonex-onboard.vercel.app/logo.png" 
              alt="Autonex Logo" 
              style={{
                height: '40px',
                width: 'auto',
              }}
            />
            <div style={{
              fontSize: '36px',
              fontWeight: 900,
              background: 'linear-gradient(135deg, #007BFF, #0056B3)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              textTransform: 'uppercase',
              letterSpacing: '3px'
            }}>ONBOARDING</div>
          </div>
          <div style={{ display: 'flex', gap: '15px' }}>
            <button style={{
              padding: '12px 28px',
              background: 'linear-gradient(135deg, #007BFF, #0056B3)',
              border: 'none',
              color: '#fff',
              fontWeight: 700,
              cursor: 'pointer',
              borderRadius: '50px',
              transition: 'all 0.3s',
              boxShadow: '0 5px 15px rgba(131, 56, 236, 0.4)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px)';
              e.currentTarget.style.boxShadow = '0 10px 25px rgba(131, 56, 236, 0.6)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 5px 15px rgba(131, 56, 236, 0.4)';
            }}
            >Dashboard</button>
            <button style={{
              padding: '12px 28px',
              background: 'linear-gradient(135deg, #007BFF, #0056B3)',
              border: 'none',
              color: '#fff',
              fontWeight: 700,
              cursor: 'pointer',
              borderRadius: '50px',
              transition: 'all 0.3s',
              boxShadow: '0 5px 15px rgba(131, 56, 236, 0.4)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px)';
              e.currentTarget.style.boxShadow = '0 10px 25px rgba(131, 56, 236, 0.6)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 5px 15px rgba(131, 56, 236, 0.4)';
            }}
            >Progress</button>
            <button 
              onClick={() => router.push('/chat')}
              style={{
                padding: '12px 28px',
                background: 'linear-gradient(135deg, #007BFF, #0056B3)',
                border: 'none',
                color: '#fff',
                fontWeight: 700,
                cursor: 'pointer',
                borderRadius: '50px',
                transition: 'all 0.3s',
                boxShadow: '0 5px 15px rgba(131, 56, 236, 0.4)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.boxShadow = '0 10px 25px rgba(131, 56, 236, 0.6)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 5px 15px rgba(131, 56, 236, 0.4)';
              }}
            >💬 Support Chat</button>
            <button 
              onClick={logout}
              style={{
                padding: '12px 28px',
                background: 'linear-gradient(135deg, #007BFF, #0056B3)',
                border: 'none',
                color: '#fff',
                fontWeight: 700,
                cursor: 'pointer',
                borderRadius: '50px',
                transition: 'all 0.3s',
                boxShadow: '0 5px 15px rgba(131, 56, 236, 0.4)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.boxShadow = '0 10px 25px rgba(131, 56, 236, 0.6)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 5px 15px rgba(131, 56, 236, 0.4)';
              }}
            >Logout</button>
          </div>
        </div>
        
        {/* Stats Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '25px',
          marginBottom: '40px'
        }}>
          {[
            { number: completedSections, label: 'Sections Completed' },
            { number: inProgressSections, label: 'In Progress' },
            { number: remainingSections, label: 'Sections Remaining' },
            { number: `${overallProgress}%`, label: 'Overall Progress' }
          ].map((stat, idx) => (
            <div
              key={idx}
              style={{
                background: 'rgba(255, 255, 255, 0.95)',
                padding: '35px',
                borderRadius: '25px',
                textAlign: 'center',
                boxShadow: '0 15px 40px rgba(0, 0, 0, 0.2)',
                transition: 'all 0.4s',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-15px) rotate(2deg)';
                e.currentTarget.style.boxShadow = '0 25px 60px rgba(0, 0, 0, 0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) rotate(0deg)';
                e.currentTarget.style.boxShadow = '0 15px 40px rgba(0, 0, 0, 0.2)';
              }}
            >
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '5px',
                background: 'linear-gradient(90deg, #007BFF, #0056B3)'
              }}></div>
              <div style={{
                fontSize: '56px',
                fontWeight: 900,
                background: 'linear-gradient(135deg, #007BFF, #0056B3)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                marginBottom: '10px'
              }}>{stat.number}</div>
              <div style={{
                color: '#333',
                fontSize: '16px',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}>{stat.label}</div>
            </div>
          ))}
        </div>
        
        {/* Main Content */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr',
          gap: '30px'
        }}>
          {/* Welcome Card */}
          <div style={{
            background: 'rgba(255, 255, 255, 0.95)',
            padding: '50px',
            borderRadius: '30px',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)'
          }}>
            <h1 style={{
              fontSize: '48px',
              fontWeight: 900,
              marginBottom: '25px',
              background: 'linear-gradient(135deg, #007BFF, #0056B3)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              textTransform: 'uppercase',
              letterSpacing: '2px'
            }}>Welcome Back!</h1>
            <p style={{
              color: '#333',
              fontSize: '20px',
              marginBottom: '30px',
              lineHeight: 1.8,
              fontWeight: 500
            }}>
              Continue your learning journey at your own pace. Complete sections when you're ready and take quizzes to test your knowledge.
            </p>
            {isAdmin && (
              <button
                onClick={() => router.push('/admin')}
                style={{
                  padding: '15px 35px',
                  background: 'linear-gradient(135deg, #007BFF, #0056B3)',
                  border: 'none',
                  color: '#fff',
                  fontWeight: 700,
                  fontSize: '18px',
                  cursor: 'pointer',
                  borderRadius: '50px',
                  marginRight: '15px',
                  transition: 'all 0.3s',
                  boxShadow: '0 5px 15px rgba(131, 56, 236, 0.4)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-3px)';
                  e.currentTarget.style.boxShadow = '0 10px 25px rgba(131, 56, 236, 0.6)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 5px 15px rgba(131, 56, 236, 0.4)';
                }}
              >Admin Panel</button>
            )}
            {isMentor && (
              <button
                onClick={() => router.push('/mentor')}
                style={{
                  padding: '15px 35px',
                  background: 'linear-gradient(135deg, #007BFF, #0056B3)',
                  border: 'none',
                  color: '#fff',
                  fontWeight: 700,
                  fontSize: '18px',
                  cursor: 'pointer',
                  borderRadius: '50px',
                  marginRight: '15px',
                  transition: 'all 0.3s',
                  boxShadow: '0 5px 15px rgba(131, 56, 236, 0.4)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-3px)';
                  e.currentTarget.style.boxShadow = '0 10px 25px rgba(131, 56, 236, 0.6)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 5px 15px rgba(131, 56, 236, 0.4)';
                }}
              >Mentor Dashboard</button>
            )}
            <button 
              onClick={() => router.push(`/section/${currentSectionNum}`)}
              style={{
                padding: '18px 45px',
                background: 'linear-gradient(135deg, #007BFF, #0056B3)',
                border: 'none',
                color: '#fff',
                fontWeight: 900,
                fontSize: '18px',
                textTransform: 'uppercase',
                cursor: 'pointer',
                borderRadius: '50px',
                boxShadow: '0 10px 30px rgba(131, 56, 236, 0.5)',
                transition: 'all 0.3s',
                letterSpacing: '1px'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px) scale(1.05)';
                e.currentTarget.style.boxShadow = '0 15px 40px rgba(131, 56, 236, 0.7)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(131, 56, 236, 0.5)';
              }}
            >Continue Learning →</button>
            
            <h2 style={{
              color: '#007BFF',
              marginTop: '50px',
              marginBottom: '25px',
              fontSize: '28px',
              fontWeight: 900,
              textTransform: 'uppercase'
            }}>Sections</h2>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
              marginTop: '30px'
            }}>
              {sections.map((section, idx) => {
                const sectionNum = idx + 1;
                // Find progress by day (since we're using day-based progress)
                const progress = mappedProgress.find((p: any) => {
                  return (p.section === sectionNum) || (p.day === sectionNum);
                });
                const status = progress?.status || 'NOT_STARTED';
                const isCurrentSection = sectionNum === currentSectionNum;
                const quizScore = progress?.quizScore;
                const passedQuiz = progress?.passedQuiz || (quizScore !== undefined && quizScore >= 80);
                
                let bgGradient = 'linear-gradient(135deg, #e5e7eb, #d1d5db)';
                let borderColor = '#e5e7eb';
                
                if (status === 'COMPLETED') {
                  bgGradient = 'linear-gradient(135deg, #0056B3, #007BFF)';
                  borderColor = '#0056B3';
                } else if (status === 'IN_PROGRESS' || isCurrentSection) {
                  bgGradient = 'linear-gradient(135deg, #007BFF, #0056B3)';
                  borderColor = '#007BFF';
                }

                return (
                  <button
                    key={section.id}
                    onClick={() => router.push(`/section/${sectionNum}`)}
                    style={{
                      background: bgGradient,
                      border: `3px solid ${borderColor}`,
                      color: '#fff',
                      padding: '25px 30px',
                      borderRadius: '20px',
                      cursor: 'pointer',
                      transition: 'all 0.4s',
                      textAlign: 'left',
                      boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)',
                      transform: isCurrentSection ? 'scale(1.02)' : 'scale(1)'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateX(10px) scale(1.02)';
                      e.currentTarget.style.boxShadow = '0 15px 40px rgba(0, 0, 0, 0.3)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = isCurrentSection ? 'translateX(0) scale(1.02)' : 'translateX(0) scale(1)';
                      e.currentTarget.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.2)';
                    }}
                  >
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '10px'
                    }}>
                      <div style={{
                        fontSize: '20px',
                        fontWeight: 900,
                        textTransform: 'uppercase'
                      }}>Section {sectionNum}: {section.title}</div>
                      {status === 'COMPLETED' && (
                        <div style={{
                          fontSize: '24px'
                        }}>✓</div>
                      )}
                      {status === 'IN_PROGRESS' && (
                        <div style={{
                          fontSize: '20px',
                          fontWeight: 700
                        }}>→</div>
                      )}
                    </div>
                    <div style={{
                      fontSize: '14px',
                      opacity: 0.9,
                      marginBottom: '8px'
                    }}>{section.description}</div>
                    <div style={{
                      fontSize: '12px',
                      opacity: 0.8,
                      marginBottom: '5px'
                    }}>Estimated: {section.estimatedDuration} {section.hasQuiz && '• Includes Quiz'}</div>
                    {status === 'COMPLETED' && progress?.quizScore !== undefined && progress?.quizScore >= 80 && (
                      <div style={{
                        fontSize: '13px',
                        fontWeight: 700,
                        color: '#10b981',
                        marginTop: '8px',
                        padding: '5px 10px',
                        background: 'rgba(16, 185, 129, 0.1)',
                        borderRadius: '10px',
                        display: 'inline-block'
                      }}>
                        ✓ Quiz Passed: {progress.quizScore}%
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
          
          {/* Quick Stats Card */}
          <div style={{
            background: 'rgba(255, 255, 255, 0.95)',
            padding: '50px',
            borderRadius: '30px',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)'
          }}>
            <h2 style={{
              color: '#007BFF',
              marginBottom: '25px',
              fontSize: '28px',
              fontWeight: 900,
              textTransform: 'uppercase'
            }}>Quick Stats</h2>
            <div style={{ marginBottom: '30px' }}>
              <div style={{
                color: '#333',
                marginBottom: '15px',
                fontWeight: 600,
                fontSize: '16px'
              }}>Activities Completed</div>
              <div style={{
                background: '#f0f0f0',
                height: '35px',
                borderRadius: '50px',
                overflow: 'hidden',
                boxShadow: 'inset 0 2px 5px rgba(0,0,0,0.1)'
              }}>
                <div style={{
                  background: 'linear-gradient(90deg, #007BFF, #0056B3)',
                  height: '100%',
                  width: `${overallProgress}%`,
                  borderRadius: '50px',
                  transition: 'width 0.3s'
                }}></div>
              </div>
            </div>
            <div style={{ marginBottom: '30px' }}>
              <div style={{
                color: '#333',
                marginBottom: '15px',
                fontWeight: 600,
                fontSize: '16px'
              }}>Quizzes Passed</div>
              <div style={{
                background: '#f0f0f0',
                height: '35px',
                borderRadius: '50px',
                overflow: 'hidden',
                boxShadow: 'inset 0 2px 5px rgba(0,0,0,0.1)'
              }}>
                <div style={{
                  background: 'linear-gradient(90deg, #0056B3, #007BFF)',
                  height: '100%',
                  width: `${(completedSections / totalSections) * 100}%`,
                  borderRadius: '50px',
                  transition: 'width 0.3s'
                }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
