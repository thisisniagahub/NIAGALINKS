import { createServerComponentClient } from '@supabase/auth-helpers-nextjs';
import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';

/**
 * Create Supabase client for Server Components
 * Use this in Server Components, Server Actions, and Route Handlers
 */
export const createServerSupabaseClient = () => {
  const cookieStore = cookies();
  return createServerComponentClient({ cookies: () => cookieStore });
};

/**
 * Create Supabase client for Middleware
 */
export const createMiddlewareSupabaseClient = (req, res) => {
  return createMiddlewareClient({ req, res });
};

/**
 * Get current user from Supabase (server-side)
 */
export const getServerUser = async () => {
  try {
    const supabase = createServerSupabaseClient();
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error) {
      console.error('Error getting user:', error);
      return null;
    }

    return user;
  } catch (error) {
    console.error('Error in getServerUser:', error);
    return null;
  }
};

/**
 * Get session from Supabase (server-side)
 */
export const getServerSession = async () => {
  try {
    const supabase = createServerSupabaseClient();
    const {
      data: { session },
      error,
    } = await supabase.auth.getSession();

    if (error) {
      console.error('Error getting session:', error);
      return null;
    }

    return session;
  } catch (error) {
    console.error('Error in getServerSession:', error);
    return null;
  }
};
