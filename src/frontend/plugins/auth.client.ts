export default defineNuxtPlugin(() => {
  console.log('Auth plugin starting - attempting to restore session')
  
  const authStore = useAuthStore()
  
  // Initialize auth state synchronously
  authStore.initializeAuth()
  
  console.log('Auth plugin - After initializeAuth, state:', {
    isAuthenticated: authStore.isAuthenticated,
    user: authStore.user,
    token: authStore.token
  })
})
