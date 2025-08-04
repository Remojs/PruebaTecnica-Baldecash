<template>
  <div>
    <!-- Page Header -->
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900">Dashboard</h1>
      <p class="mt-2 text-gray-600">Welcome back, {{ user?.name }}!</p>
    </div>

    <!-- Stats Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <!-- Total Users -->
      <div class="card">
        <div class="card-body">
          <div class="flex items-center">
            <div class="p-3 rounded-full bg-blue-100">
              <svg class="h-6 w-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5 0a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Total Users</p>
              <p class="text-2xl font-semibold text-gray-900">{{ usersCount || 0 }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Admin Users -->
      <div class="card">
        <div class="card-body">
          <div class="flex items-center">
            <div class="p-3 rounded-full bg-green-100">
              <svg class="h-6 w-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Admin Users</p>
              <p class="text-2xl font-semibold text-gray-900">{{ adminUsersCount || 0 }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Revisor Users -->
      <div class="card">
        <div class="card-body">
          <div class="flex items-center">
            <div class="p-3 rounded-full bg-yellow-100">
              <svg class="h-6 w-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Revisor Users</p>
              <p class="text-2xl font-semibold text-gray-900">{{ revisorUsersCount || 0 }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Your Role -->
      <div class="card">
        <div class="card-body">
          <div class="flex items-center">
            <div class="p-3 rounded-full bg-purple-100">
              <svg class="h-6 w-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Your Role</p>
              <p class="text-2xl font-semibold text-gray-900 capitalize">{{ user?.role }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Quick Actions -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      <!-- Recent Users -->
      <div class="card">
        <div class="card-header">
          <h3 class="text-lg font-medium text-gray-900">Recent Users</h3>
        </div>
        <div class="card-body">
          <div v-if="isUsersLoading" class="text-center py-4">
            <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto"></div>
            <p class="text-gray-500 mt-2">Loading users...</p>
          </div>
          
          <div v-else-if="recentUsers.length === 0" class="text-center py-4">
            <p class="text-gray-500">No users found</p>
          </div>
          
          <div v-else class="space-y-3">
            <div 
              v-for="user in recentUsers" 
              :key="user.id"
              class="flex items-center justify-between py-2 px-3 bg-gray-50 rounded-lg"
            >
              <div class="flex items-center space-x-3">
                <div class="h-8 w-8 bg-primary-100 rounded-full flex items-center justify-center">
                  <span class="text-primary-600 font-medium text-sm">
                    {{ user.name.charAt(0).toUpperCase() }}
                  </span>
                </div>
                <div>
                  <p class="text-sm font-medium text-gray-900">{{ user.name }}</p>
                  <p class="text-xs text-gray-500">{{ user.email }}</p>
                </div>
              </div>
              <span 
                class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                :class="{
                  'bg-green-100 text-green-800': user.role === 'admin',
                  'bg-blue-100 text-blue-800': user.role === 'revisor'
                }"
              >
                {{ user.role }}
              </span>
            </div>
          </div>
          
          <div v-if="isAdmin" class="mt-4 pt-4 border-t border-gray-200">
            <NuxtLink 
              to="/users" 
              class="text-primary-600 hover:text-primary-700 text-sm font-medium"
            >
              View all users →
            </NuxtLink>
          </div>
        </div>
      </div>

      <!-- System Info -->
      <div class="card">
        <div class="card-header">
          <h3 class="text-lg font-medium text-gray-900">System Information</h3>
        </div>
        <div class="card-body">
          <div class="space-y-4">
            <div class="flex justify-between items-center">
              <span class="text-sm text-gray-600">Version</span>
              <span class="text-sm font-medium text-gray-900">1.0.0</span>
            </div>
            <div class="flex justify-between items-center">
              <span class="text-sm text-gray-600">Last Login</span>
              <span class="text-sm font-medium text-gray-900">{{ formattedLastLogin }}</span>
            </div>
            <div class="flex justify-between items-center">
              <span class="text-sm text-gray-600">Browser</span>
              <span class="text-sm font-medium text-gray-900">{{ browserInfo }}</span>
            </div>
            <div class="flex justify-between items-center">
              <span class="text-sm text-gray-600">Status</span>
              <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                Online
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Admin Actions -->
    <div v-if="isAdmin" class="card">
      <div class="card-header">
        <h3 class="text-lg font-medium text-gray-900">Quick Actions</h3>
      </div>
      <div class="card-body">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <NuxtLink 
            to="/users/new"
            class="flex items-center p-4 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors"
          >
            <div class="p-2 bg-primary-600 rounded-lg">
              <svg class="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </div>
            <div class="ml-3">
              <p class="text-sm font-medium text-gray-900">Add User</p>
              <p class="text-xs text-gray-500">Create new user</p>
            </div>
          </NuxtLink>

          <NuxtLink 
            to="/users"
            class="flex items-center p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
          >
            <div class="p-2 bg-green-600 rounded-lg">
              <svg class="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5 0a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
            <div class="ml-3">
              <p class="text-sm font-medium text-gray-900">Manage Users</p>
              <p class="text-xs text-gray-500">View and edit users</p>
            </div>
          </NuxtLink>

          <button
            @click="refreshData"
            :disabled="isUsersLoading"
            class="flex items-center p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors disabled:opacity-50"
          >
            <div class="p-2 bg-blue-600 rounded-lg">
              <svg class="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </div>
            <div class="ml-3">
              <p class="text-sm font-medium text-gray-900">Refresh Data</p>
              <p class="text-xs text-gray-500">Update statistics</p>
            </div>
          </button>

          <div class="flex items-center p-4 bg-gray-50 rounded-lg">
            <div class="p-2 bg-gray-600 rounded-lg">
              <svg class="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <div class="ml-3">
              <p class="text-sm font-medium text-gray-900">Reports</p>
              <p class="text-xs text-gray-500">Coming soon</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  middleware: 'auth'
})

const { user, isAdmin } = useAuth()
const { users, isLoading: isUsersLoading, usersCount, fetchUsers } = useUsers()

// Computed properties for stats
const adminUsersCount = computed(() => 
  users.value.filter(user => user.role === 'admin').length
)

const revisorUsersCount = computed(() => 
  users.value.filter(user => user.role === 'revisor').length
)

const recentUsers = computed(() => 
  users.value.slice(0, 5)
)

// System info
const formattedLastLogin = computed(() => {
  return new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
})

const browserInfo = computed(() => {
  if (process.client) {
    const ua = navigator.userAgent
    if (ua.includes('Chrome')) return 'Chrome'
    if (ua.includes('Firefox')) return 'Firefox'
    if (ua.includes('Safari')) return 'Safari'
    if (ua.includes('Edge')) return 'Edge'
    return 'Unknown'
  }
  return 'Unknown'
})

// Load initial data
const refreshData = async () => {
  if (isAdmin.value) {
    await fetchUsers(1, 10)
  }
}

// Load data on mount
onMounted(async () => {
  await refreshData()
})

// Set page title
useHead({
  title: 'Dashboard - BaldeCash'
})
</script>
