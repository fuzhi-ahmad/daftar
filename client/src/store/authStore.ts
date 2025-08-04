import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { authApi } from '@/services/authApi'
import toast from 'react-hot-toast'

export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  role: 'user' | 'admin' | 'mentor'
  isEmailVerified: boolean
}

interface AuthState {
  user: User | null
  token: string | null
  isLoading: boolean
  isAuthenticated: boolean
  
  // Actions
  login: (email: string, password: string) => Promise<void>
  register: (name: string, email: string, password: string) => Promise<void>
  logout: () => void
  googleLogin: (credential: string) => Promise<void>
  initializeAuth: () => void
  updateUser: (user: Partial<User>) => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isLoading: false,
      isAuthenticated: false,

      login: async (email: string, password: string) => {
        try {
          set({ isLoading: true })
          const response = await authApi.login({ email, password })
          
          set({
            user: response.user,
            token: response.token,
            isAuthenticated: true,
            isLoading: false,
          })
          
          toast.success('Login berhasil!')
        } catch (error: any) {
          set({ isLoading: false })
          toast.error(error.response?.data?.message || 'Login gagal')
          throw error
        }
      },

      register: async (name: string, email: string, password: string) => {
        try {
          set({ isLoading: true })
          const response = await authApi.register({ name, email, password })
          
          set({
            user: response.user,
            token: response.token,
            isAuthenticated: true,
            isLoading: false,
          })
          
          toast.success('Registrasi berhasil!')
        } catch (error: any) {
          set({ isLoading: false })
          toast.error(error.response?.data?.message || 'Registrasi gagal')
          throw error
        }
      },

      googleLogin: async (credential: string) => {
        try {
          set({ isLoading: true })
          const response = await authApi.googleLogin({ credential })
          
          set({
            user: response.user,
            token: response.token,
            isAuthenticated: true,
            isLoading: false,
          })
          
          toast.success('Login dengan Google berhasil!')
        } catch (error: any) {
          set({ isLoading: false })
          toast.error(error.response?.data?.message || 'Login Google gagal')
          throw error
        }
      },

      logout: () => {
        set({
          user: null,
          token: null,
          isAuthenticated: false,
        })
        toast.success('Logout berhasil!')
      },

      initializeAuth: () => {
        const { token } = get()
        if (token) {
          // Verify token validity
          authApi.verifyToken(token)
            .then((response) => {
              set({
                user: response.user,
                isAuthenticated: true,
              })
            })
            .catch(() => {
              // Token invalid, clear auth state
              set({
                user: null,
                token: null,
                isAuthenticated: false,
              })
            })
        }
      },

      updateUser: (userData: Partial<User>) => {
        const { user } = get()
        if (user) {
          set({
            user: { ...user, ...userData }
          })
        }
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        token: state.token,
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
)