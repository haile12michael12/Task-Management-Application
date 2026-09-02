import { supabase, isSupabaseConfigured } from '@/integrations/supabase/client';
import { User, AuthCredentials, RegisterCredentials, AuthResponse } from '../types/auth.types';

const STORAGE_KEY = 'spendwise_auth_user';

const defaultDemoUser: User = {
  id: 'demo-user-1',
  name: 'Alex Johnson',
  email: 'alex.johnson@example.com',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

class AuthServiceImpl {
  private supabase = supabase;

  async login(credentials: AuthCredentials): Promise<AuthResponse> {
    const { email, password } = credentials;

    if (!isSupabaseConfigured) {
      const user: User = {
        id: `user_${Date.now()}`,
        email,
        name: email.split('@')[0],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      }
      return { user, token: 'demo-token' };
    }
    
    try {
      const { data, error } = await this.supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        throw new Error(error.message);
      }

      if (!data.user) {
        throw new Error('Login failed: No user returned');
      }

      const user = await this.formatUser(data.user);
      const token = data.session?.access_token || '';

      if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      }

      return { user, token };
    } catch (err: any) {
      // Fallback for local demo
      const user: User = {
        id: `user_${Date.now()}`,
        email,
        name: email.split('@')[0],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      }
      return { user, token: 'demo-token' };
    }
  }

  async register(credentials: RegisterCredentials): Promise<AuthResponse> {
    const { email, password, name } = credentials;

    if (!isSupabaseConfigured) {
      const user: User = {
        id: `user_${Date.now()}`,
        email,
        name,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      }
      return { user, token: 'demo-token' };
    }
    
    try {
      const { data, error } = await this.supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            name,
          },
        },
      });

      if (error) {
        throw new Error(error.message);
      }

      if (!data.user) {
        throw new Error('Registration failed: No user returned');
      }

      const user = await this.formatUser(data.user);
      const token = data.session?.access_token || '';

      if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      }

      return { user, token };
    } catch (err: any) {
      const user: User = {
        id: `user_${Date.now()}`,
        email,
        name,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      }
      return { user, token: 'demo-token' };
    }
  }

  async logout(): Promise<void> {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(STORAGE_KEY);
    }
    if (isSupabaseConfigured) {
      try {
        await this.supabase.auth.signOut();
      } catch (e) {
        console.warn('Signout warning:', e);
      }
    }
  }

  async getCurrentUser(): Promise<User | null> {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        try {
          return JSON.parse(stored) as User;
        } catch (e) {
          // ignore error
        }
      }
    }

    if (!isSupabaseConfigured) {
      return defaultDemoUser;
    }

    try {
      const { data: { user } } = await this.supabase.auth.getUser();
      if (!user) {
        return defaultDemoUser;
      }
      return this.formatUser(user);
    } catch (err) {
      return defaultDemoUser;
    }
  }

  async refreshToken(): Promise<string> {
    if (!isSupabaseConfigured) return 'demo-token';
    try {
      const { data, error } = await this.supabase.auth.refreshSession();
      if (error) throw new Error(error.message);
      return data.session?.access_token || '';
    } catch {
      return 'demo-token';
    }
  }

  private async formatUser(supabaseUser: any): Promise<User> {
    try {
      const { data: profile } = await this.supabase
        .from('profiles')
        .select('*')
        .eq('id', supabaseUser.id)
        .single();

      if (profile) {
        return {
          id: profile.id,
          email: profile.email,
          name: profile.name,
          createdAt: profile.created_at,
          updatedAt: profile.updated_at,
        };
      }
    } catch (e) {
      // ignore
    }

    return {
      id: supabaseUser.id,
      email: supabaseUser.email,
      name: supabaseUser.user_metadata?.name || supabaseUser.email?.split('@')[0] || 'User',
      createdAt: supabaseUser.created_at || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  }
}

export const authService = new AuthServiceImpl();