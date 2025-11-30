import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  sendPasswordResetEmail,
} from 'firebase/auth'
import type { User } from 'firebase/auth'
import { auth } from '../config/firebase'

interface AuthState {
  user: User | null
  loading: boolean
  error: string | null
  login: (email: string, password: string) => Promise<void>
  register: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
  resetPassword: (email: string) => Promise<void>
  setUser: (user: User | null) => void
  setLoading: (loading: boolean) => void
  clearError: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      loading: true,
      error: null,

      login: async (email: string, password: string) => {
        try {
          set({ error: null, loading: true })
          const userCredential = await signInWithEmailAndPassword(
            auth,
            email,
            password
          )
          set({ user: userCredential.user, loading: false })
        } catch (error: any) {
          const errorMessage =
            error.code === 'auth/invalid-email'
              ? 'Invalid email address'
              : error.code === 'auth/user-not-found'
              ? 'User not found'
              : error.code === 'auth/wrong-password'
              ? 'Wrong password'
              : error.code === 'auth/too-many-requests'
              ? 'Too many failed attempts. Please try again later'
              : error.message || 'Failed to sign in'
          set({ error: errorMessage, loading: false })
          throw error
        }
      },

      register: async (email: string, password: string) => {
        try {
          set({ error: null, loading: true })
          const userCredential = await createUserWithEmailAndPassword(
            auth,
            email,
            password
          )
          set({ user: userCredential.user, loading: false })
        } catch (error: any) {
          const errorMessage =
            error.code === 'auth/email-already-in-use'
              ? 'Email already in use'
              : error.code === 'auth/invalid-email'
              ? 'Invalid email address'
              : error.code === 'auth/weak-password'
              ? 'Password should be at least 6 characters'
              : error.message || 'Failed to create account'
          set({ error: errorMessage, loading: false })
          throw error
        }
      },

      logout: async () => {
        try {
          await signOut(auth)
          set({ user: null, error: null })
        } catch (error: any) {
          set({ error: error.message || 'Failed to sign out' })
          throw error
        }
      },

      resetPassword: async (email: string) => {
        try {
          set({ error: null })
          await sendPasswordResetEmail(auth, email)
        } catch (error: any) {
          const errorMessage =
            error.code === 'auth/user-not-found'
              ? 'User not found'
              : error.code === 'auth/invalid-email'
              ? 'Invalid email address'
              : error.message || 'Failed to send password reset email'
          set({ error: errorMessage })
          throw error
        }
      },

      setUser: (user: User | null) => set({ user }),
      setLoading: (loading: boolean) => set({ loading }),
      clearError: () => set({ error: null }),
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ user: state.user }),
    }
  )
)

onAuthStateChanged(auth, (user) => {
  useAuthStore.getState().setUser(user)
  useAuthStore.getState().setLoading(false)
})
