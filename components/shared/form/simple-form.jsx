import { useState } from 'react';
import { useRouter } from 'next/router';
import LoadingDots from '@/components/utils/loading-dots';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { Mail, Lock, User, Zap, AlertCircle } from 'lucide-react';
// Import dynamically to avoid SSR issues
let simpleAuth;
if (typeof window !== 'undefined') {
  simpleAuth = require('@/lib/simple-auth').default;
}

export default function SimpleForm({ type = 'login' }) {
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showForm, setShowForm] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (!simpleAuth) {
        toast.error('Authentication system not loaded. Please refresh the page.');
        setIsLoading(false);
        return;
      }

      let result;
      
      if (type === 'login') {
        result = await simpleAuth.signIn(email, password);
      } else {
        result = await simpleAuth.signUp(email, password, name);
      }

      if (result.success) {
        toast.success(type === 'login' ? 'Welcome back!' : 'Account created successfully!');
        
        // Store user info for the app
        if (typeof window !== 'undefined') {
          sessionStorage.setItem('currentUser', JSON.stringify(result.session.user));
        }
        
        // Redirect to admin dashboard
        setTimeout(() => {
          window.location.href = '/admin';
        }, 500);
      } else {
        toast.error(result.error || 'Something went wrong');
      }
    } catch (error) {
      console.error('Auth error:', error);
      toast.error('Authentication failed');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoLogin = async (demoEmail) => {
    console.log('Demo login clicked for:', demoEmail);
    setIsLoading(true);
    try {
      if (!simpleAuth) {
        console.error('SimpleAuth not loaded!');
        toast.error('Authentication system not loaded. Please refresh the page.');
        setIsLoading(false);
        return;
      }
      
      console.log('Attempting sign in...');
      const result = await simpleAuth.signIn(demoEmail, demoEmail === 'demo@librelinks.com' ? 'demo123' : 'admin123');
      
      if (result.success) {
        toast.success(`Logged in as ${result.session.user.name}!`);
        
        if (typeof window !== 'undefined') {
          sessionStorage.setItem('currentUser', JSON.stringify(result.session.user));
        }
        
        setTimeout(() => {
          router.push('/admin');
        }, 500);
      }
    } catch (error) {
      toast.error('Demo login failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col space-y-4 bg-gray-50 px-4 py-8 sm:px-16">
      {/* Quick Demo Access */}
      <div className="space-y-2">
        <button
          onClick={() => {
            console.log('Button clicked!');
            handleDemoLogin('demo@librelinks.com');
          }}
          disabled={isLoading}
          className="flex h-10 w-full items-center justify-center rounded-md bg-gradient-to-r from-purple-600 to-pink-600 text-white text-sm font-semibold transition-all hover:opacity-90 focus:outline-none disabled:opacity-50"
        >
          {isLoading ? <LoadingDots color="#ffffff" /> : (
            <>
              <Zap size={16} className="mr-2" />
              Try Demo Account
            </>
          )}
        </button>
        
        <button
          onClick={() => handleDemoLogin('admin@librelinks.com')}
          disabled={isLoading}
          className="flex h-10 w-full items-center justify-center rounded-md bg-gradient-to-r from-blue-600 to-cyan-600 text-white text-sm font-semibold transition-all hover:opacity-90 focus:outline-none disabled:opacity-50"
        >
          {isLoading ? <LoadingDots color="#ffffff" /> : (
            <>
              <User size={16} className="mr-2" />
              Try Admin Account
            </>
          )}
        </button>
      </div>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-gray-50 px-2 text-gray-500">Or use email</span>
        </div>
      </div>

      {/* Email/Password Form Toggle */}
      {!showForm ? (
        <button
          onClick={() => setShowForm(true)}
          className="flex h-10 w-full items-center justify-center rounded-md border-2 border-dashed border-gray-300 bg-white text-sm font-medium text-gray-600 transition-all hover:border-gray-400 hover:text-gray-800 focus:outline-none"
        >
          <Mail size={16} className="mr-2" />
          {type === 'login' ? 'Sign In' : 'Sign Up'} with Email
        </button>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3">
          {type === 'register' && (
            <input
              type="text"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm placeholder-gray-400 focus:border-black focus:outline-none"
            />
          )}
          
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm placeholder-gray-400 focus:border-black focus:outline-none"
          />
          
          <input
            type="password"
            placeholder="Password (min 6 characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm placeholder-gray-400 focus:border-black focus:outline-none"
          />
          
          <button
            type="submit"
            disabled={isLoading}
            className="flex h-10 w-full items-center justify-center rounded-md bg-black text-white text-sm font-semibold transition-all hover:bg-gray-800 focus:outline-none disabled:opacity-50"
          >
            {isLoading ? <LoadingDots color="#ffffff" /> : (
              <>
                <Lock size={16} className="mr-2" />
                {type === 'login' ? 'Sign In' : 'Create Account'}
              </>
            )}
          </button>
          
          <button
            type="button"
            onClick={() => setShowForm(false)}
            className="w-full text-xs text-gray-500 hover:text-gray-700"
          >
            Cancel
          </button>
        </form>
      )}

      {/* Toggle between login/register */}
      {type === 'login' ? (
        <p className="text-center text-sm text-gray-600">
          Don&apos;t have an account?{' '}
          <Link href="/register" className="font-semibold text-gray-800 hover:underline">
            Sign up
          </Link>
        </p>
      ) : (
        <p className="text-center text-sm text-gray-600">
          Already have an account?{' '}
          <Link href="/login" className="font-semibold text-gray-800 hover:underline">
            Sign in
          </Link>
        </p>
      )}

      {/* Info Box */}
      <div className="mt-2 rounded-md bg-blue-50 border border-blue-200 p-3">
        <div className="flex items-start">
          <AlertCircle size={16} className="text-blue-600 mt-0.5 mr-2 flex-shrink-0" />
          <div className="text-xs text-blue-800">
            <p className="font-semibold">No setup required!</p>
            <p className="mt-1">This uses local authentication - perfect for testing and development. Your data is saved in browser storage.</p>
            {type === 'login' && (
              <p className="mt-2 text-blue-700">
                <strong>Demo credentials:</strong><br/>
                Email: demo@librelinks.com | Pass: demo123<br/>
                Email: admin@librelinks.com | Pass: admin123
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
