export default defineNuxtRouteMiddleware(async (to) => {
  // Skip auth check for public routes
  const publicRoutes = ['/login']
  if (publicRoutes.includes(to.path)) {
    console.log('Auth middleware - Skipping auth check for public route:', to.path)
    return
  }

  const authStore = useAuthStore()
  
  console.log('Auth middleware - Route:', to.path)
  console.log('Auth middleware - Current state before init:', {
    isAuthenticated: authStore.isAuthenticated,
    user: authStore.user,
    token: authStore.token
  })
  
  // Ensure auth state is initialized and wait for it
  if (process.client) {
    console.log('Auth middleware - Ensuring auth initialization')
    
    // Wait for auth initialization inline
    if (!authStore.isAuthenticated && !authStore.token) {
      authStore.initializeAuth()
      // Give a small delay for reactivity to update
      await new Promise(resolve => setTimeout(resolve, 100))
    }
    
    console.log('Auth middleware - State after initialization:', {
      isAuthenticated: authStore.isAuthenticated,
      user: authStore.user,
      token: authStore.token
    })
  }

  // Check if user is authenticated
  if (!authStore.isAuthenticated) {
    console.log('Auth middleware - User not authenticated, redirecting to login')
    return navigateTo('/login')
  }
  
  // If user is authenticated and accessing root, redirect to users
  if (to.path === '/' && authStore.isAuthenticated) {
    console.log('Auth middleware - Authenticated user accessing root, redirecting to users')
    return navigateTo('/users')
  }
  
  console.log('Auth middleware - Access granted to:', to.path)
})
