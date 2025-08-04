// Utility to ensure auth is initialized before proceeding
export const waitForAuthInitialization = async (): Promise<void> => {
  if (!process.client) return

  const authStore = useAuthStore()
  
  // If already initialized, return immediately
  if (authStore.isAuthenticated || authStore.token) {
    return
  }

  // Try to initialize
  authStore.initializeAuth()
  
  // Give a small delay for reactivity to update
  await new Promise(resolve => setTimeout(resolve, 10))
}
