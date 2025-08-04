import { defineStore } from 'pinia'
import type { User, UsersState, ApiResponse, PaginatedResponse, RegisterData } from '~/types'

export const useUsersStore = defineStore('users', {
  state: (): UsersState => ({
    users: [],
    currentUser: null,
    isLoading: false,
    pagination: {
      currentPage: 1,
      lastPage: 1,
      perPage: 10,
      total: 0
    }
  }),

  actions: {
    async fetchUsers(page: number = 1, perPage: number = 10): Promise<ApiResponse<PaginatedResponse<User>>> {
      this.isLoading = true
      const authStore = useAuthStore()

      try {
        const { data } = await $fetch<ApiResponse<PaginatedResponse<User>>>(`/users?page=${page}&per_page=${perPage}`, {
          method: 'GET',
          baseURL: useRuntimeConfig().public.apiUrl,
          headers: {
            Authorization: `Bearer ${authStore.token}`
          }
        })

        if (data) {
          this.users = data.data
          this.pagination = {
            currentPage: data.current_page,
            lastPage: data.last_page,
            perPage: data.per_page,
            total: data.total
          }
          return { success: true, data }
        }

        return { success: false, message: 'Failed to fetch users' }
      } catch (error: any) {
        console.error('Fetch users error:', error)
        return {
          success: false,
          message: error.data?.message || 'Error fetching users',
          errors: error.data?.errors
        }
      } finally {
        this.isLoading = false
      }
    },

    async createUser(userData: RegisterData): Promise<ApiResponse<User>> {
      this.isLoading = true
      const authStore = useAuthStore()

      try {
        const { data } = await $fetch<ApiResponse<User>>('/users', {
          method: 'POST',
          baseURL: useRuntimeConfig().public.apiUrl,
          headers: {
            Authorization: `Bearer ${authStore.token}`
          },
          body: userData
        })

        if (data) {
          this.users.unshift(data)
          return { success: true, data, message: 'User created successfully' }
        }

        return { success: false, message: 'Failed to create user' }
      } catch (error: any) {
        console.error('Create user error:', error)
        return {
          success: false,
          message: error.data?.message || 'Error creating user',
          errors: error.data?.errors
        }
      } finally {
        this.isLoading = false
      }
    },

    async updateUser(id: number, userData: Partial<User>): Promise<ApiResponse<User>> {
      this.isLoading = true
      const authStore = useAuthStore()

      try {
        const { data } = await $fetch<ApiResponse<User>>(`/users/${id}`, {
          method: 'PUT',
          baseURL: useRuntimeConfig().public.apiUrl,
          headers: {
            Authorization: `Bearer ${authStore.token}`
          },
          body: userData
        })

        if (data) {
          const index = this.users.findIndex(user => user.id === id)
          if (index !== -1) {
            this.users[index] = data
          }
          return { success: true, data, message: 'User updated successfully' }
        }

        return { success: false, message: 'Failed to update user' }
      } catch (error: any) {
        console.error('Update user error:', error)
        return {
          success: false,
          message: error.data?.message || 'Error updating user',
          errors: error.data?.errors
        }
      } finally {
        this.isLoading = false
      }
    },

    async deleteUser(id: number): Promise<ApiResponse> {
      this.isLoading = true
      const authStore = useAuthStore()

      try {
        await $fetch(`/users/${id}`, {
          method: 'DELETE',
          baseURL: useRuntimeConfig().public.apiUrl,
          headers: {
            Authorization: `Bearer ${authStore.token}`
          }
        })

        this.users = this.users.filter(user => user.id !== id)
        return { success: true, message: 'User deleted successfully' }
      } catch (error: any) {
        console.error('Delete user error:', error)
        return {
          success: false,
          message: error.data?.message || 'Error deleting user',
          errors: error.data?.errors
        }
      } finally {
        this.isLoading = false
      }
    },

    async getUserById(id: number): Promise<ApiResponse<User>> {
      this.isLoading = true
      const authStore = useAuthStore()

      try {
        const { data } = await $fetch<ApiResponse<User>>(`/users/${id}`, {
          method: 'GET',
          baseURL: useRuntimeConfig().public.apiUrl,
          headers: {
            Authorization: `Bearer ${authStore.token}`
          }
        })

        if (data) {
          this.currentUser = data
          return { success: true, data }
        }

        return { success: false, message: 'User not found' }
      } catch (error: any) {
        console.error('Get user error:', error)
        return {
          success: false,
          message: error.data?.message || 'Error fetching user',
          errors: error.data?.errors
        }
      } finally {
        this.isLoading = false
      }
    },

    clearCurrentUser(): void {
      this.currentUser = null
    }
  },

  getters: {
    getUsersCount: (state) => state.users.length,
    hasUsers: (state) => state.users.length > 0,
    getUserByEmail: (state) => (email: string) => 
      state.users.find(user => user.email === email)
  }
})
