export default defineNuxtRouteMiddleware(() => {
  const authStore = useAuthStore()
  
  // Check if user is authenticated first
  if (!authStore.isAuthenticated) {
    return navigateTo('/login')
  }

  // Both admin and revisor can access users page
  // Admin can do CRUD operations, revisor can only view
  if (!authStore.isAdmin && !authStore.isRevisor) {
    throw createError({
      statusCode: 403,
      statusMessage: 'Access denied. Users management access required.'
    })
  }
})
