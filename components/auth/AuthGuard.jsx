import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import simpleAuth from '@/lib/simple-auth';
import LoadingDots from '@/components/utils/loading-dots';

export default function AuthGuard({ children }) {
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // Check if user is authenticated
    const checkAuth = () => {
      if (simpleAuth && simpleAuth.isAuthenticated()) {
        setIsAuthenticated(true);
        setIsLoading(false);
      } else {
        // Check sessionStorage as backup
        const user = sessionStorage.getItem('currentUser');
        if (user) {
          setIsAuthenticated(true);
          setIsLoading(false);
        } else {
          // Not authenticated, redirect to login
          router.push('/login');
        }
      }
    };

    checkAuth();
  }, [router]);

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-center">
          <LoadingDots color="#000000" />
          <p className="mt-4 text-sm text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return <>{children}</>;
}
