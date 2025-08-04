<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Navigation Header -->
    <nav class="bg-white shadow-sm border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between h-16">
          <!-- Logo and Brand -->
          <div class="flex items-center">
            <NuxtLink to="/dashboard" class="flex items-center space-x-2">
              <div class="flex-shrink-0">
                <div class="h-8 w-8 bg-primary-600 rounded-lg flex items-center justify-center">
                  <span class="text-white font-bold text-sm">BC</span>
                </div>
              </div>
              <span class="text-xl font-semibold text-gray-900">BaldeCash</span>
            </NuxtLink>
          </div>

          <!-- Navigation Links -->
          <div class="hidden md:flex items-center space-x-8">
            <NuxtLink 
              to="/dashboard" 
              class="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors"
              :class="{ 'text-primary-600 border-b-2 border-primary-600': $route.path === '/dashboard' }"
            >
              Dashboard
            </NuxtLink>
            
            <NuxtLink 
              v-if="isAdmin" 
              to="/users" 
              class="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors"
              :class="{ 'text-primary-600 border-b-2 border-primary-600': $route.path.startsWith('/users') }"
            >
              Users
            </NuxtLink>
          </div>

          <!-- User Menu -->
          <div class="flex items-center space-x-4">
            <!-- User info -->
            <div class="hidden md:flex items-center space-x-3">
              <div class="text-right">
                <p class="text-sm font-medium text-gray-900">{{ user?.name }}</p>
                <p class="text-xs text-gray-500 capitalize">{{ user?.role }}</p>
              </div>
              <div class="h-8 w-8 bg-primary-100 rounded-full flex items-center justify-center">
                <span class="text-primary-600 font-medium text-sm">
                  {{ user?.name?.charAt(0).toUpperCase() }}
                </span>
              </div>
            </div>

            <!-- Logout button -->
            <button
              @click="handleLogout"
              :disabled="isLoading"
              class="text-gray-600 hover:text-gray-900 p-2 rounded-md transition-colors"
              title="Logout"
            >
              <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <!-- Mobile menu button -->
      <div class="md:hidden flex items-center justify-between px-4 py-3 border-t border-gray-200">
        <div class="flex items-center space-x-3">
          <div class="h-8 w-8 bg-primary-100 rounded-full flex items-center justify-center">
            <span class="text-primary-600 font-medium text-sm">
              {{ user?.name?.charAt(0).toUpperCase() }}
            </span>
          </div>
          <div>
            <p class="text-sm font-medium text-gray-900">{{ user?.name }}</p>
            <p class="text-xs text-gray-500 capitalize">{{ user?.role }}</p>
          </div>
        </div>
        
        <div class="flex space-x-2">
          <NuxtLink 
            to="/dashboard" 
            class="px-3 py-2 rounded-md text-sm font-medium"
            :class="$route.path === '/dashboard' ? 'bg-primary-100 text-primary-700' : 'text-gray-600 hover:text-gray-900'"
          >
            Dashboard
          </NuxtLink>
          
          <NuxtLink 
            v-if="isAdmin" 
            to="/users" 
            class="px-3 py-2 rounded-md text-sm font-medium"
            :class="$route.path.startsWith('/users') ? 'bg-primary-100 text-primary-700' : 'text-gray-600 hover:text-gray-900'"
          >
            Users
          </NuxtLink>
        </div>
      </div>
    </nav>

    <!-- Main Content -->
    <main class="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
      <slot />
    </main>

    <!-- Loading Overlay -->
    <div 
      v-if="isLoading" 
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
    >
      <div class="bg-white rounded-lg p-6 flex items-center space-x-4">
        <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        <span class="text-gray-900">Loading...</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { user, isAuthenticated, isLoading, logout, isAdmin } = useAuth()

// Redirect to login if not authenticated
if (!isAuthenticated.value) {
  await navigateTo('/login')
}

const handleLogout = async () => {
  try {
    await logout()
  } catch (error) {
    console.error('Logout error:', error)
  }
}
</script>
