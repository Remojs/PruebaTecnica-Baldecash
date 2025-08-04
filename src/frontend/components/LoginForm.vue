<template>
  <form @submit.prevent="handleSubmit" class="space-y-6">
    <!-- Alert para errores -->
    <div v-if="errorMessage" class="bg-red-50 border-l-4 border-red-400 text-red-700 px-4 py-3 rounded-r shadow-lg">
      <div class="flex items-center">
        <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
        </svg>
        {{ errorMessage }}
      </div>
    </div>

    <!-- Campo Email -->
    <div>
      <label for="email" class="block text-sm font-semibold text-slate-700 mb-2">
        <span class="flex items-center">
          <svg class="w-4 h-4 mr-2 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
          </svg>
          Correo electrónico
        </span>
      </label>
      <div class="relative">
        <input
          id="email"
          v-model="form.email"
          type="email"
          autocomplete="email"
          required
          :disabled="loading"
          class="input-field pl-11"
          placeholder="usuario@ejemplo.com"
        />
        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <svg class="h-5 w-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
          </svg>
        </div>
      </div>
      <p v-if="errors.email" class="mt-2 text-sm text-red-600 flex items-center">
        <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
        </svg>
        {{ errors.email }}
      </p>
    </div>

    <!-- Campo Password -->
    <div>
      <label for="password" class="block text-sm font-semibold text-slate-700 mb-2">
        <span class="flex items-center">
          <svg class="w-4 h-4 mr-2 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          Contraseña
        </span>
      </label>
      <div class="relative">
        <input
          id="password"
          v-model="form.password"
          type="password"
          autocomplete="current-password"
          required
          :disabled="loading"
          class="input-field pl-11"
          placeholder="••••••••"
        />
        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <svg class="h-5 w-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
        </div>
      </div>
      <p v-if="errors.password" class="mt-2 text-sm text-red-600 flex items-center">
        <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
        </svg>
        {{ errors.password }}
      </p>
    </div>

    <!-- Botón Submit -->
    <div>
      <button
        type="submit"
        :disabled="!isFormValid || loading"
        class="btn-primary w-full py-3 text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center"
      >
        <span v-if="loading" class="mr-3">
          <svg class="animate-spin h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        </span>
        <span v-else class="mr-3">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
          </svg>
        </span>
        {{ loading ? 'Iniciando sesión...' : 'Iniciar Sesión' }}
      </button>
    </div>

    <!-- Credenciales demo -->
    <div class="mt-6 p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-lg border border-emerald-200">
      <h3 class="text-sm font-semibold text-emerald-800 mb-2 flex items-center">
        <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd" />
        </svg>
        Credenciales de Prueba
      </h3>
      <div class="space-y-2 text-sm text-emerald-700">
        <div class="flex items-center justify-between bg-white/60 px-3 py-2 rounded">
          <span class="font-medium">Admin:</span>
          <code class="text-emerald-600 font-mono">admin@example.com / password</code>
        </div>
        <div class="flex items-center justify-between bg-white/60 px-3 py-2 rounded">
          <span class="font-medium">Revisor:</span>
          <code class="text-emerald-600 font-mono">user@example.com / password</code>
        </div>
      </div>
    </div>
  </form>
</template>

<script setup lang="ts">
import type { LoginCredentials } from '~/types'

// Form state
const form = reactive<LoginCredentials>({
  email: '',
  password: ''
})

const loading = ref(false)
const errorMessage = ref('')
const errors = reactive({
  email: '',
  password: ''
})

// Auth store
const authStore = useAuthStore()
const auth = useAuth()

// Form validation
const isFormValid = computed(() => {
  return form.email && 
         form.password && 
         form.password.length >= 6 && 
         isValidEmail(form.email)
})

// Email validation helper
function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Validate individual fields
function validateField(field: keyof typeof errors) {
  errors[field] = ''
  
  if (field === 'email') {
    if (!form.email) {
      errors.email = 'El correo es requerido'
    } else if (!isValidEmail(form.email)) {
      errors.email = 'Ingrese un correo válido'
    }
  }
  
  if (field === 'password') {
    if (!form.password) {
      errors.password = 'La contraseña es requerida'
    } else if (form.password.length < 6) {
      errors.password = 'La contraseña debe tener al menos 6 caracteres'
    }
  }
}

// Watch form changes for validation
watch(() => form.email, () => validateField('email'))
watch(() => form.password, () => validateField('password'))

// Handle form submission
async function handleSubmit() {
  loading.value = true
  errorMessage.value = ''
  
  // Validate all fields
  validateField('email')
  validateField('password')
  
  // Check if form has errors
  if (errors.email || errors.password) {
    loading.value = false
    return
  }
  
  try {
    const result = await auth.login(form)
    
    console.log('Login result:', result)
    
    // El login fue exitoso si no hay error
    // Esperar un momento para que se complete el login
    await new Promise(resolve => setTimeout(resolve, 500))
    
    // Redirigir directamente y forzar recarga completa
    window.location.href = '/users'
  } catch (error: any) {
    console.error('Login error:', error)
    errorMessage.value = error.response?.data?.message || 'Error al iniciar sesión. Verifique sus credenciales.'
  } finally {
    loading.value = false
  }
}
</script>
