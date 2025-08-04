import type { User, LoginCredentials, ApiResponse, LoginResponse } from '~/types'

export const useAuth = () => {
  const authStore = useAuthStore()
  
  console.log('useAuth composable - Current auth state:', {
    isAuthenticated: authStore.isAuthenticated,
    user: authStore.user,
    token: authStore.token
  })
  
  const user = computed(() => authStore.user)
  const isAuthenticated = computed(() => authStore.isAuthenticated)
  const isLoading = computed(() => authStore.isLoading)

  const login = async (credentials: LoginCredentials): Promise<ApiResponse<LoginResponse>> => {
    return await authStore.login(credentials)
  }

  const logout = async (): Promise<void> => {
    await authStore.logout()
  }

  const hasRole = (role: 'admin' | 'revisor'): boolean => {
    return authStore.hasRole(role)
  }

  const isAdmin = (): boolean => {
    return authStore.isAdmin
  }

  const isRevisor = (): boolean => {
    return authStore.isRevisor
  }

  return {
    // State
    user: readonly(user),
    isAuthenticated: readonly(isAuthenticated),
    isLoading: readonly(isLoading),
    
    // Actions
    login,
    logout,
    
    // Role checks
    hasRole,
    isAdmin,
    isRevisor
  }
}
