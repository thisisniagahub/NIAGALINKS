import { useState, useEffect } from 'react';
import Head from 'next/head';

export default function TestAuth() {
  const [status, setStatus] = useState('Loading...');
  const [authData, setAuthData] = useState(null);

  useEffect(() => {
    // Check localStorage
    const checkAuth = () => {
      try {
        // Check for auth data
        const authSession = localStorage.getItem('librelinks_auth');
        const currentUser = sessionStorage.getItem('currentUser');
        const users = localStorage.getItem('librelinks_users');
        
        const data = {
          hasAuth: !!authSession,
          hasUser: !!currentUser,
          hasUsers: !!users,
          authSession: authSession ? JSON.parse(authSession) : null,
          currentUser: currentUser ? JSON.parse(currentUser) : null,
          users: users ? JSON.parse(users) : null
        };
        
        setAuthData(data);
        
        if (data.hasAuth || data.hasUser) {
          setStatus('✅ Authenticated');
        } else if (data.hasUsers) {
          setStatus('⚠️ Users exist but not logged in');
        } else {
          setStatus('❌ No auth data found');
        }
      } catch (error) {
        setStatus('❌ Error: ' + error.message);
        console.error('Auth check error:', error);
      }
    };

    checkAuth();
  }, []);

  const createTestUser = () => {
    try {
      const demoUsers = {
        'demo@librelinks.com': {
          email: 'demo@librelinks.com',
          password: 'demo123',
          name: 'Demo User',
          handle: 'demo',
          createdAt: new Date().toISOString()
        },
        'admin@librelinks.com': {
          email: 'admin@librelinks.com',
          password: 'admin123',
          name: 'Admin User',
          handle: 'admin',
          createdAt: new Date().toISOString()
        }
      };
      
      localStorage.setItem('librelinks_users', JSON.stringify(demoUsers));
      alert('Demo users created! Refresh the page.');
      window.location.reload();
    } catch (error) {
      alert('Error creating users: ' + error.message);
    }
  };

  const simulateLogin = () => {
    try {
      const session = {
        user: {
          id: 'demo_id_123',
          email: 'demo@librelinks.com',
          name: 'Demo User',
          handle: 'demo'
        },
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
      };
      
      localStorage.setItem('librelinks_auth', JSON.stringify(session));
      sessionStorage.setItem('currentUser', JSON.stringify(session.user));
      
      alert('Login simulated! You can now go to /admin');
      window.location.href = '/admin';
    } catch (error) {
      alert('Error simulating login: ' + error.message);
    }
  };

  const clearAuth = () => {
    localStorage.removeItem('librelinks_auth');
    localStorage.removeItem('librelinks_users');
    sessionStorage.removeItem('currentUser');
    window.location.reload();
  };

  return (
    <>
      <Head>
        <title>Test Authentication</title>
      </Head>
      <div className="p-8 max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Authentication Test Page</h1>
        
        <div className="mb-8 p-6 bg-gray-100 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">Status: {status}</h2>
          
          <div className="space-y-4">
            <button
              onClick={createTestUser}
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 mr-2"
            >
              Create Demo Users
            </button>
            
            <button
              onClick={simulateLogin}
              className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 mr-2"
            >
              Simulate Login
            </button>
            
            <button
              onClick={clearAuth}
              className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 mr-2"
            >
              Clear All Auth Data
            </button>
            
            <button
              onClick={() => window.location.href = '/login'}
              className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600"
            >
              Go to Login Page
            </button>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4">Auth Data:</h3>
          <pre className="bg-gray-100 p-4 rounded overflow-auto text-xs">
            {JSON.stringify(authData, null, 2)}
          </pre>
        </div>
        
        <div className="mt-8 p-6 bg-yellow-50 border border-yellow-200 rounded-lg">
          <h3 className="text-lg font-semibold mb-2">Instructions:</h3>
          <ol className="list-decimal list-inside space-y-2 text-sm">
            <li>Click &quot;Create Demo Users&quot; if no users exist</li>
            <li>Go to /login and try the demo accounts</li>
            <li>Or click &quot;Simulate Login&quot; to bypass login form</li>
            <li>Check browser console for any errors</li>
            <li>Press F12 and check Console tab for debug messages</li>
          </ol>
        </div>
      </div>
    </>
  );
}
