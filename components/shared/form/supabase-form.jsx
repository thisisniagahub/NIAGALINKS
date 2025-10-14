import { useState } from 'react';
import { useRouter } from 'next/router';
import { supabase, signInWithEmail, signUpWithEmail, signInWithGoogle, signInWithGitHub } from '@/lib/supabase';
import LoadingDots from '@/components/utils/loading-dots';
import Link from 'next/link';
import GoogleIcon from '@/components/utils/google-icon';
import toast from 'react-hot-toast';
import { Github, Mail } from 'lucide-react';

export default function SupabaseForm({ type = 'login' }) {
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showEmailForm, setShowEmailForm] = useState(false);
  const router = useRouter();

  const handleEmailAuth = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (type === 'login') {
        const { data, error } = await signInWithEmail(email, password);
        if (error) throw error;
        
        toast.success('Login successful!');
        router.push('/admin');
      } else {
        const { data, error } = await signUpWithEmail(email, password);
        if (error) throw error;
        
        toast.success('Check your email to confirm your account!');
      }
    } catch (error) {
      toast.error(error.message || 'Authentication failed');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleAuth = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await signInWithGoogle();
      if (error) throw error;
      // Redirect handled by Supabase
    } catch (error) {
      toast.error(error.message || 'Google authentication failed');
      setIsLoading(false);
    }
  };

  const handleGitHubAuth = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await signInWithGitHub();
      if (error) throw error;
      // Redirect handled by Supabase
    } catch (error) {
      toast.error(error.message || 'GitHub authentication failed');
      setIsLoading(false);
    }
  };

  // Demo login for testing
  const handleDemoLogin = async () => {
    setIsLoading(true);
    try {
      // Use a demo account
      const { data, error } = await signInWithEmail('demo@librelinks.com', 'demo123456');
      if (error) {
        // If demo account doesn't exist, create it
        const { data: signUpData, error: signUpError } = await signUpWithEmail('demo@librelinks.com', 'demo123456');
        if (signUpError) throw signUpError;
        
        // Then sign in
        const { data: loginData, error: loginError } = await signInWithEmail('demo@librelinks.com', 'demo123456');
        if (loginError) throw loginError;
      }
      
      toast.success('Logged in as demo user!');
      router.push('/admin');
    } catch (error) {
      toast.error('Demo login failed. Please set up Supabase first.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col space-y-4 bg-gray-50 px-4 py-8 sm:px-16">
      {/* Demo Login Button */}
      <button
        onClick={handleDemoLogin}
        disabled={isLoading}
        className="flex h-10 w-full items-center justify-center rounded-md bg-gradient-to-r from-purple-600 to-pink-600 text-white text-sm font-semibold transition-all hover:opacity-90 focus:outline-none disabled:opacity-50"
      >
        {isLoading ? <LoadingDots color="#ffffff" /> : '🚀 Try Demo Account'}
      </button>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-gray-50 px-2 text-gray-500">Or continue with</span>
        </div>
      </div>

      {/* Social Login Buttons */}
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={handleGoogleAuth}
          disabled={isLoading}
          className="flex h-10 items-center justify-center rounded-md border border-gray-300 bg-white text-sm font-medium transition-all hover:bg-gray-50 focus:outline-none disabled:opacity-50"
        >
          <GoogleIcon />
          <span className="ml-2">Google</span>
        </button>

        <button
          onClick={handleGitHubAuth}
          disabled={isLoading}
          className="flex h-10 items-center justify-center rounded-md border border-gray-300 bg-white text-sm font-medium transition-all hover:bg-gray-50 focus:outline-none disabled:opacity-50"
        >
          <Github size={16} />
          <span className="ml-2">GitHub</span>
        </button>
      </div>

      {/* Email Login Toggle */}
      <button
        onClick={() => setShowEmailForm(!showEmailForm)}
        className="flex h-10 w-full items-center justify-center rounded-md border border-gray-300 bg-white text-sm font-medium transition-all hover:bg-gray-50 focus:outline-none"
      >
        <Mail size={16} />
        <span className="ml-2">Email / Password</span>
      </button>

      {/* Email Form */}
      {showEmailForm && (
        <form onSubmit={handleEmailAuth} className="space-y-3">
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
            placeholder="Password"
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
            {isLoading ? <LoadingDots color="#ffffff" /> : (type === 'login' ? 'Sign In' : 'Sign Up')}
          </button>
        </form>
      )}

      {/* Toggle between login/register */}
      {type === 'login' ? (
        <p className="text-center text-sm text-gray-600">
          Don&apos;t have an account?{' '}
          <Link href="/register" className="font-semibold text-gray-800">
            Sign up
          </Link>
        </p>
      ) : (
        <p className="text-center text-sm text-gray-600">
          Already have an account?{' '}
          <Link href="/login" className="font-semibold text-gray-800">
            Sign in
          </Link>
        </p>
      )}

      {/* Supabase Setup Help */}
      <div className="mt-4 rounded-md bg-amber-50 border border-amber-200 p-3">
        <p className="text-xs text-amber-800">
          <strong>First time?</strong> Click &quot;Try Demo Account&quot; to test the app instantly!
        </p>
        <p className="text-xs text-amber-700 mt-1">
          To use your own account, set up Supabase (free) - check SUPABASE_SETUP.md
        </p>
      </div>
    </div>
  );
}
