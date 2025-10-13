// Simple Authentication System - No External Services Required!
// This uses localStorage for demo/development purposes

class SimpleAuth {
  constructor() {
    this.storageKey = 'librelinks_auth';
    this.users = this.loadUsers();
  }

  // Load users from localStorage
  loadUsers() {
    if (typeof window === 'undefined') return {};
    const stored = localStorage.getItem('librelinks_users');
    if (!stored) {
      // Create demo users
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
      return demoUsers;
    }
    return JSON.parse(stored);
  }

  // Save users to localStorage
  saveUsers() {
    if (typeof window === 'undefined') return;
    localStorage.setItem('librelinks_users', JSON.stringify(this.users));
  }

  // Get current session
  getSession() {
    if (typeof window === 'undefined') return null;
    const session = localStorage.getItem(this.storageKey);
    return session ? JSON.parse(session) : null;
  }

  // Sign in
  async signIn(email, password) {
    const user = this.users[email];
    if (!user || user.password !== password) {
      return { 
        success: false, 
        error: 'Invalid email or password' 
      };
    }

    const session = {
      user: {
        id: btoa(email), // Simple ID generation
        email: user.email,
        name: user.name,
        handle: user.handle
      },
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString() // 24 hours
    };

    if (typeof window !== 'undefined') {
      localStorage.setItem(this.storageKey, JSON.stringify(session));
    }

    return { 
      success: true, 
      session 
    };
  }

  // Sign up
  async signUp(email, password, name) {
    if (this.users[email]) {
      return { 
        success: false, 
        error: 'Email already registered' 
      };
    }

    const handle = email.split('@')[0].replace(/[^a-z0-9]/gi, '');
    
    this.users[email] = {
      email,
      password,
      name: name || email.split('@')[0],
      handle: handle + Math.floor(Math.random() * 1000),
      createdAt: new Date().toISOString()
    };

    this.saveUsers();

    // Auto sign in after sign up
    return this.signIn(email, password);
  }

  // Sign out
  async signOut() {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(this.storageKey);
    }
    return { success: true };
  }

  // Check if user is authenticated
  isAuthenticated() {
    const session = this.getSession();
    if (!session) return false;
    
    const expiry = new Date(session.expiresAt);
    return expiry > new Date();
  }

  // Get current user
  getCurrentUser() {
    const session = this.getSession();
    return session?.user || null;
  }
}

// Create singleton instance
const simpleAuth = typeof window !== 'undefined' ? new SimpleAuth() : null;

export default simpleAuth;
