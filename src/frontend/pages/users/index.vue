<template>
  <div class="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
    <!-- Header -->
    <header class="bg-white/80 backdrop-blur-md shadow-lg border-b border-emerald-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center py-6">
          <div class="flex items-center">
            <div class="h-10 w-10 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full flex items-center justify-center shadow-lg">
              <span class="text-white font-bold text-lg">BC</span>
            </div>
            <h1 class="ml-4 text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">BaldeCash</h1>
          </div>
          
          <div class="flex items-center space-x-6">
            <div class="flex items-center space-x-3">
              <div class="h-8 w-8 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center">
                <svg class="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd" />
                </svg>
              </div>
              <span class="text-sm font-medium text-slate-700">
                {{ authStore.user?.full_name || authStore.user?.name || `${authStore.user?.first_name} ${authStore.user?.last_name}` || 'Usuario' }}
                ({{ authStore.isAdmin ? 'Administrador' : 'Revisor' }})
              </span>
            </div>
            <button 
              @click="handleLogout"
              class="inline-flex items-center px-4 py-2 text-sm font-medium text-slate-600 hover:text-emerald-600 bg-white/60 hover:bg-white rounded-lg border border-slate-200 hover:border-emerald-300 transition-all duration-200 hover:shadow-md"
            >
              <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Cerrar Sesión
            </button>
          </div>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="max-w-7xl mx-auto py-8 sm:px-6 lg:px-8">
      <div class="px-4 py-6 sm:px-0">
        <!-- Page Header -->
        <div class="flex justify-between items-center mb-8">
          <div>
            <h2 class="text-3xl font-bold text-slate-800 flex items-center">
              <svg class="w-8 h-8 mr-3 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
              </svg>
              Gestión de Usuarios
            </h2>
            <p class="text-lg text-slate-600 mt-1">Administra los usuarios del sistema</p>
          </div>
          
          <!-- New User Button - Only for Admins -->
          <div class="flex gap-3">
            <!-- Debug Button -->
            <button
              @click="debugAuthState"
              class="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded text-sm"
            >
              Debug Auth
            </button>
            
            <button
              v-if="authStore.isAdmin"
              @click="openCreateModal"
              class="btn-primary text-lg px-6 py-3 flex items-center"
            >
              <svg class="w-6 h-6 mr-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              Nuevo Usuario
            </button>
          </div>
        </div>

        <!-- Users Table -->
        <UserTable 
          :users="[...(users || [])]" 
          :loading="loading"
          :can-edit="authStore.isAdmin"
          :can-delete="authStore.isAdmin"
          @edit="openEditModal"
          @delete="handleDeleteUser"
        />
      </div>
    </main>

    <!-- User Modal -->
    <UserModal 
      v-if="showModal"
      :mode="modalMode"
      :user="selectedUser"
      @close="closeModal"
      @save="handleSaveUser"
    />
  </div>
</template>

<script setup lang="ts">
import type { User } from '~/types'

// Middleware - require authentication and users access (admin or revisor)
definePageMeta({
  middleware: ['auth', 'users']
})

// Use the users composable
const { users, loading, error, fetchAll, createUser, updateUser, deleteUser } = useUsers()
const authStore = useAuthStore()

// Modal state
const showModal = ref(false)
const modalMode = ref<'create' | 'edit'>('create')
const selectedUser = ref<User | null>(null)

// Load users on mount
onMounted(async () => {
  console.log('Loading users page...')
  console.log('Auth state:', {
    isAuthenticated: authStore.isAuthenticated,
    token: authStore.token,
    user: authStore.user
  })
  
  // If not authenticated, try auto-login for development
  if (!authStore.isAuthenticated) {
    console.log('Not authenticated, attempting auto-login...')
    try {
      // Try to login as admin first for full functionality
      await authStore.login({
        email: 'admin@example.com',
        password: 'password'
      })
      console.log('Auto-login successful as admin')
    } catch (error) {
      console.error('Auto-login as admin failed, trying revisor...', error)
      try {
        // Fallback to revisor for read-only access
        await authStore.login({
          email: 'user@example.com',
          password: 'password'
        })
        console.log('Auto-login successful as revisor')
      } catch (reviewerError) {
        console.error('All auto-login attempts failed:', reviewerError)
        // Redirect to login if auto-login fails
        return navigateTo('/login')
      }
    }
  }
  
  // Try to load users
  await fetchAll()
  
  // Log the result
  console.log('Users loaded:', users.value)
  console.log('Loading state:', loading.value)
  console.log('Error state:', error.value)
})

// Modal handlers
function openCreateModal() {
  navigateTo('/users/new')
}

function openEditModal(user: User) {
  console.log('Opening edit modal for user:', user)
  modalMode.value = 'edit'
  selectedUser.value = user
  showModal.value = true
}

function closeModal() {
  showModal.value = false
  selectedUser.value = null
}

// User CRUD handlers
async function handleSaveUser(userData: any) {
  console.log('HANDLE SAVE USER - Received data:', userData)
  
  if (modalMode.value === 'create') {
    // Create new user
    try {
      const result = await createUser(userData)
      
      if (result.success) {
        console.log('User created successfully')
        // Esperar un momento y recargar la página
        await new Promise(resolve => setTimeout(resolve, 500))
        window.location.reload()
      } else {
        console.error('Error creating user:', result.message)
        await fetchAll()
      }
    } catch (error) {
      console.error('Error creating user:', error)
      await fetchAll()
    }
  } else if (selectedUser.value) {
    // Update existing user
    console.log('UPDATING USER - ID:', selectedUser.value.id, 'Data:', userData)
    try {
      const result = await updateUser(selectedUser.value.id, userData)
      
      if (result.success) {
        console.log('User updated successfully')
        // Esperar un momento y recargar la página
        await new Promise(resolve => setTimeout(resolve, 500))
        window.location.reload()
      } else {
        console.error('Error updating user:', result.message)
        await fetchAll()
      }
    } catch (error) {
      console.error('Error updating user:', error)
      await fetchAll()
    }
  }
  
  closeModal()
}

async function handleDeleteUser(user: User) {
  const userName = user.name || user.full_name || `${user.first_name} ${user.last_name}`
  if (!confirm(`¿Está seguro de eliminar al usuario ${userName}?`)) {
    return
  }
  
  console.log('Deleting user:', user)
  
  try {
    await deleteUser(user.id)
    // Esperar un momento y recargar la página
    await new Promise(resolve => setTimeout(resolve, 500))
    window.location.reload()
  } catch (error) {
    console.error('Error deleting user:', error)
    // En caso de error, al menos refrescar la lista
    await fetchAll()
  }
}

// Handle logout with page reload
async function handleLogout() {
  try {
    await authStore.logout()
    // Esperar un momento para que se complete el logout
    await new Promise(resolve => setTimeout(resolve, 500))
    // Redirigir a login y recargar la página
    await navigateTo('/login')
    window.location.reload()
  } catch (error) {
    console.error('Error during logout:', error)
    // En caso de error, forzar redirect y reload
    await navigateTo('/login')
    window.location.reload()
  }
}

// Debug function
function debugAuthState() {
  console.log('=== DEBUG AUTH STATE ===')
  console.log('authStore.isAuthenticated:', authStore.isAuthenticated)
  console.log('authStore.isAdmin:', authStore.isAdmin)
  console.log('authStore.user:', authStore.user)
  console.log('authStore.user?.role:', authStore.user?.role)
  console.log('authStore.token:', authStore.token)
  console.log('localStorage auth_token:', localStorage.getItem('auth_token'))
  console.log('localStorage auth_user:', localStorage.getItem('auth_user'))
  
  alert(`Admin status: ${authStore.isAdmin}\nUser role: ${authStore.user?.role}\nCheck console for full details`)
}

// Set page title
useHead({
  title: 'Usuarios - BaldeCash',
  meta: [
    { name: 'description', content: 'Gestión de usuarios del sistema BaldeCash' }
  ]
})
</script>
