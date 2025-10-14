import { createContext, useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { supabase } from '@/lib/supabase';
import { db } from '@/lib/db';
import toast from 'react-hot-toast';

const AuthContext = createContext({});

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [dbUser, setDbUser] = useState(null);
  const router = useRouter();

  // Sync Supabase user with database
  const syncUserWithDatabase = async (supabaseUser) => {
    if (!supabaseUser) return null;

    try {
      // Check if user exists in database
      let existingUser = await db.user.findUnique({
        where: { email: supabaseUser.email },
      });

      if (!existingUser) {
        // Create user in database
        existingUser = await db.user.create({
          data: {
            email: supabaseUser.email,
            name: supabaseUser.user_metadata?.full_name || supabaseUser.email?.split('@')[0],
            image: supabaseUser.user_metadata?.avatar_url || supabaseUser.user_metadata?.picture,
            handle: `user${Date.now()}`, // Generate unique handle
          },
        });
      }

      setDbUser(existingUser);
      return existingUser;
    } catch (error) {
      console.error('Error syncing user with database:', error);
      return null;
    }
  };

  // Initialize auth state
  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user) {
        syncUserWithDatabase(session.user);
      }
      setLoading(false);
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      console.log('Auth event:', event);
      setSession(session);
      setUser(session?.user ?? null);

      if (session?.user) {
        await syncUserWithDatabase(session.user);
      } else {
        setDbUser(null);
      }

      setLoading(false);

      // Handle different auth events
      if (event === 'SIGNED_IN') {
        toast.success('Signed in successfully!');
        router.push('/admin');
      } else if (event === 'SIGNED_OUT') {
        toast.success('Signed out successfully!');
        router.push('/');
      } else if (event === 'USER_UPDATED') {
        toast.success('Profile updated!');
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  // Sign in with email and password
  const signInWithEmail = async (email, password) => {
    try {
      setLoading(true);
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      return { data, error: null };
    } catch (error) {
      console.error('Error signing in:', error);
      toast.error(error.message || 'Error signing in');
      return { data: null, error };
    } finally {
      setLoading(false);
    }
  };

  // Sign up with email and password
  const signUpWithEmail = async (email, password, metadata = {}) => {
    try {
      setLoading(true);
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: metadata,
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        },
      });

      if (error) throw error;

      toast.success('Check your email for the confirmation link!');
      return { data, error: null };
    } catch (error) {
      console.error('Error signing up:', error);
      toast.error(error.message || 'Error signing up');
      return { data: null, error };
    } finally {
      setLoading(false);
    }
  };

  // Sign in with OAuth (Google, GitHub, etc.)
  const signInWithOAuth = async (provider) => {
    try {
      setLoading(true);
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      });

      if (error) throw error;

      return { data, error: null };
    } catch (error) {
      console.error(`Error signing in with ${provider}:`, error);
      toast.error(error.message || `Error signing in with ${provider}`);
      return { data: null, error };
    } finally {
      setLoading(false);
    }
  };

  // Sign in with magic link
  const signInWithMagicLink = async (email) => {
    try {
      setLoading(true);
      const { data, error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        },
      });

      if (error) throw error;

      toast.success('Check your email for the magic link!');
      return { data, error: null };
    } catch (error) {
      console.error('Error sending magic link:', error);
      toast.error(error.message || 'Error sending magic link');
      return { data: null, error };
    } finally {
      setLoading(false);
    }
  };

  // Sign out
  const signOut = async () => {
    try {
      setLoading(true);
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
    } catch (error) {
      console.error('Error signing out:', error);
      toast.error(error.message || 'Error signing out');
    } finally {
      setLoading(false);
    }
  };

  // Reset password
  const resetPassword = async (email) => {
    try {
      setLoading(true);
      const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/reset-password`,
      });

      if (error) throw error;

      toast.success('Password reset email sent!');
      return { data, error: null };
    } catch (error) {
      console.error('Error resetting password:', error);
      toast.error(error.message || 'Error resetting password');
      return { data: null, error };
    } finally {
      setLoading(false);
    }
  };

  // Update password
  const updatePassword = async (newPassword) => {
    try {
      setLoading(true);
      const { data, error } = await supabase.auth.updateUser({
        password: newPassword,
      });

      if (error) throw error;

      toast.success('Password updated successfully!');
      return { data, error: null };
    } catch (error) {
      console.error('Error updating password:', error);
      toast.error(error.message || 'Error updating password');
      return { data: null, error };
    } finally {
      setLoading(false);
    }
  };

  // Update user profile
  const updateProfile = async (updates) => {
    try {
      setLoading(true);
      const { data, error } = await supabase.auth.updateUser({
        data: updates,
      });

      if (error) throw error;

      return { data, error: null };
    } catch (error) {
      console.error('Error updating profile:', error);
      toast.error(error.message || 'Error updating profile');
      return { data: null, error };
    } finally {
      setLoading(false);
    }
  };

  const value = {
    user,
    session,
    loading,
    dbUser,
    signInWithEmail,
    signUpWithEmail,
    signInWithOAuth,
    signInWithMagicLink,
    signOut,
    resetPassword,
    updatePassword,
    updateProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
