<template>
  <div class="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center">
    <div class="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
      <h2 class="text-2xl font-bold text-center text-slate-800 mb-6">Seleccionar Rol de Prueba</h2>
      
      <div class="space-y-4">
        <!-- Admin Login -->
        <button
          @click="loginAs('admin')"
          :disabled="loading"
          class="w-full flex items-center justify-center px-4 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors disabled:opacity-50"
        >
          <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M9.504 1.132a1 1 0 01.992 0l1.75 1a1 1 0 11-.992 1.736L10 3.152l-1.254.716a1 1 0 11-.992-1.736l1.75-1z" clip-rule="evenodd" />
          </svg>
          Entrar como Administrador
        </button>
        
        <!-- Revisor Login -->
        <button
          @click="loginAs('revisor')"
          :disabled="loading"
          class="w-full flex items-center justify-center px-4 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors disabled:opacity-50"
        >
          <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd" />
          </svg>
          Entrar como Revisor
        </button>
      </div>
      
      <div v-if="loading" class="mt-4 text-center text-slate-600">
        Iniciando sesión...
      </div>
      
      <div v-if="error" class="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
        {{ error }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const authStore = useAuthStore()
const router = useRouter()

const loading = ref(false)
const error = ref('')

async function loginAs(role: 'admin' | 'revisor') {
  loading.value = true
  error.value = ''
  
  try {
    const credentials = role === 'admin' 
      ? { email: 'admin@example.com', password: 'password' }
      : { email: 'user@example.com', password: 'password' }
    
    await authStore.login(credentials)
    
    // Redirect to users page
    await router.push('/users')
  } catch (err: any) {
    error.value = err.message || 'Error al iniciar sesión'
    console.error('Login error:', err)
  } finally {
    loading.value = false
  }
}

// Set page title
useHead({
  title: 'Demo de Roles - BaldeCash',
  meta: [
    { name: 'description', content: 'Página de prueba para diferentes roles de usuario' }
  ]
})
</script>
