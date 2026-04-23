// store/authStore.ts

import {Session} from '@supabase/supabase-js';
import {create} from 'zustand';
import {supabaseService} from '../services/SupabaseService';

interface AuthState {
  session: Session | null;
  isLoading: boolean;
  errorMessage: string | null;
  isEmailConfirmationPending: boolean;

  // Derived
  isAuthenticated: boolean;

  // Actions
  refreshSession: () => Promise<void>;
  loginWithEmail: (email: string, password: string) => Promise<void>;
  signUpWithEmail: (
    email: string,
    password: string,
    displayName: string,
  ) => Promise<void>;
  signInWithApple: (idToken: string, rawNonce: string) => Promise<void>;
  signOut: () => Promise<void>;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  session: null,
  isLoading: false,
  errorMessage: null,
  isEmailConfirmationPending: false,
  get isAuthenticated() {
    return get().session !== null;
  },

  refreshSession: async () => {
    const session = await supabaseService.getCurrentSession();
    set({session});
  },

  loginWithEmail: async (email, password) => {
    set({isLoading: true, errorMessage: null});
    try {
      const session = await supabaseService.signInWithEmail(email, password);
      set({session});
    } catch (e: unknown) {
      set({errorMessage: errorMessage(e)});
    } finally {
      set({isLoading: false});
    }
  },

  signUpWithEmail: async (email, password, displayName) => {
    set({isLoading: true, errorMessage: null, isEmailConfirmationPending: false});
    try {
      const result = await supabaseService.signUpWithEmail(
        email,
        password,
        displayName,
      );
      if (!result.session) {
        set({isEmailConfirmationPending: true});
      } else {
        set({session: result.session});
      }
    } catch (e: unknown) {
      set({errorMessage: errorMessage(e)});
    } finally {
      set({isLoading: false});
    }
  },

  signInWithApple: async (idToken, rawNonce) => {
    set({isLoading: true, errorMessage: null});
    try {
      const session = await supabaseService.signInWithApple(idToken, rawNonce);
      set({session});
    } catch (e: unknown) {
      set({errorMessage: errorMessage(e)});
    } finally {
      set({isLoading: false});
    }
  },

  signOut: async () => {
    set({isLoading: true, errorMessage: null});
    try {
      await supabaseService.signOut();
      set({session: null, isEmailConfirmationPending: false});
    } catch (e: unknown) {
      set({errorMessage: errorMessage(e)});
    } finally {
      set({isLoading: false});
    }
  },

  clearError: () => set({errorMessage: null}),
}));

function errorMessage(e: unknown): string {
  if (e instanceof Error) return e.message;
  return 'Algo deu errado. Tente novamente.';
}
