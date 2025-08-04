export default defineNuxtRouteMiddleware((to) => {
  const authStore = useAuthStore()
  
  // Initialize auth if needed
  if (process.client && !authStore.isAuthenticated) {
    authStore.initializeAuth()
  }
  
  // If user is authenticated and trying to access login, redirect to dashboard
  if (authStore.isAuthenticated) {
    console.log('Login middleware - User already authenticated, redirecting to dashboard')
    return navigateTo('/dashboard')
  }
})
