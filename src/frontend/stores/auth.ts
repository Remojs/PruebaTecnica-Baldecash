import { defineStore } from 'pinia'
import type { User, LoginCredentials } from '~/types'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as User | null,
    token: null as string | null,
    isAuthenticated: false,
    isLoading: false
  }),

  getters: {
    isAdmin: (state) => state.user?.role === 'admin',
    isRevisor: (state) => state.user?.role === 'revisor'
  },

  actions: {
    async login(credentials: LoginCredentials) {
      this.isLoading = true
      try {
        const response = await $fetch<{
          message: string
          token: string
          user: User
        }>('/api/login', {
          method: 'POST',
          baseURL: 'http://localhost:8000',
          body: credentials
        })

        this.token = response.token
        this.user = response.user
        this.isAuthenticated = true

        // Guardar en localStorage para persistencia
        localStorage.setItem('auth_token', response.token)
        localStorage.setItem('auth_user', JSON.stringify(response.user))

        return response
      } catch (error: any) {
        console.error('Error de login:', error)
        throw error
      } finally {
        this.isLoading = false
      }
    },

    async logout() {
      try {
        if (this.token) {
          await $fetch('/api/logout', {
            method: 'POST',
            baseURL: 'http://localhost:8000',
            headers: {
              'Authorization': `Bearer ${this.token}`
            }
          })
        }
      } catch (error) {
        console.error('Error en logout:', error)
      } finally {
        this.token = null
        this.user = null
        this.isAuthenticated = false

        // Limpiar localStorage
        localStorage.removeItem('auth_token')
        localStorage.removeItem('auth_user')
      }
    },

    initializeAuth() {
      const token = localStorage.getItem('auth_token')
      const userStr = localStorage.getItem('auth_user')

      if (token && userStr) {
        try {
          this.token = token
          this.user = JSON.parse(userStr)
          this.isAuthenticated = true
        } catch (error) {
          console.error('Error inicializando auth:', error)
          this.clearAuth()
        }
      }
    },

    clearAuth() {
      this.token = null
      this.user = null
      this.isAuthenticated = false
      localStorage.removeItem('auth_token')
      localStorage.removeItem('auth_user')
    }
  }
})
