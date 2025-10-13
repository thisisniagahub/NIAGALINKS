import { useEffect } from 'react';
import { useRouter } from 'next/router';
import LoadingDots from '@/components/utils/loading-dots';

export default function AuthCallback() {
  const router = useRouter();

  useEffect(() => {
    const handleCallback = async () => {
      try {
        // Check if Supabase is available
        if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
          // Redirect to login if Supabase not configured
          router.push('/login?message=Please configure Supabase credentials');
          return;
        }

        // Dynamic import to avoid build errors
        const { supabase } = await import('@/lib/supabase');
        
        // Get the session from the URL
        const { data: { session }, error } = await supabase.auth.getSession();
        
        if (error) {
          console.error('Auth callback error:', error);
          router.push('/login?error=Authentication failed');
          return;
        }

        if (session) {
          // Successfully authenticated
          router.push('/admin');
        } else {
          // No session found
          router.push('/login');
        }
      } catch (err) {
        console.error('Callback error:', err);
        router.push('/login?error=Something went wrong');
      }
    };

    handleCallback();
  }, [router]);

  return (
    <div className="flex h-screen items-center justify-center">
      <div className="text-center">
        <LoadingDots color="#000000" />
        <p className="mt-4 text-sm text-gray-600">Completing authentication...</p>
      </div>
    </div>
  );
}
