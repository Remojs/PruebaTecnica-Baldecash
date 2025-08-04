export default defineNuxtRouteMiddleware(() => {
  const authStore = useAuthStore()
  
  // Check if user is authenticated first
  if (!authStore.isAuthenticated) {
    return navigateTo('/login')
  }

  // Check if user has admin role
  if (!authStore.isAdmin) {
    throw createError({
      statusCode: 403,
      statusMessage: 'Access denied. Admin role required.'
    })
  }
})
