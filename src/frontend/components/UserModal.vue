<template>
  <!-- Modal Backdrop -->
  <div class="fixed inset-0 bg-slate-900/50 backdrop-blur-sm overflow-y-auto h-full w-full z-50 flex items-center justify-center p-4" @click.self="$emit('close')">
    <!-- Modal -->
    <div class="relative w-full max-w-md">
      <div class="card border-t-4 border-emerald-500 max-h-[90vh] overflow-y-auto">
        <!-- Modal Header -->
        <div class="flex justify-between items-center p-6 border-b border-emerald-100">
          <div class="flex items-center">
            <div class="h-10 w-10 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full flex items-center justify-center mr-3">
              <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path v-if="mode === 'create'" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </div>
            <h3 class="text-xl font-bold text-slate-800">
              {{ mode === 'create' ? 'Crear Usuario' : 'Editar Usuario' }}
            </h3>
          </div>
          <button
            @click="$emit('close')"
            class="text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full p-2 transition-all duration-200"
          >
            <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- Modal Body -->
        <div class="p-6">
          <form @submit.prevent="handleSubmit" class="space-y-6">
            <!-- Alert para errores -->
            <div v-if="errorMessage" class="bg-red-50 border-l-4 border-red-400 text-red-700 px-4 py-3 rounded-r shadow-sm">
              <div class="flex items-center">
                <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
                </svg>
                {{ errorMessage }}
              </div>
            </div>

            <!-- Nombre -->
            <div>
              <label for="first_name" class="block text-sm font-semibold text-slate-700 mb-2">
                <span class="flex items-center">
                  <svg class="w-4 h-4 mr-2 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  Nombre(s)
                  <span class="text-red-500 ml-1">*</span>
                </span>
              </label>
              <input
                id="first_name"
                v-model="form.first_name"
                type="text"
                required
                :disabled="loading"
                class="input-field"
                placeholder="Ingrese el nombre"
              />
            </div>

            <!-- Apellido -->
            <div>
              <label for="last_name" class="block text-sm font-semibold text-slate-700 mb-2">
                <span class="flex items-center">
                  <svg class="w-4 h-4 mr-2 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  Apellido(s)
                  <span class="text-red-500 ml-1">*</span>
                </span>
              </label>
              <input
                id="last_name"
                v-model="form.last_name"
                type="text"
                required
                :disabled="loading"
                class="input-field"
                placeholder="Ingrese el apellido"
              />
            </div>

            <!-- Email -->
            <div>
              <label for="email" class="block text-sm font-semibold text-slate-700 mb-2">
                <span class="flex items-center">
                  <svg class="w-4 h-4 mr-2 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                  </svg>
                  Correo electrónico
                  <span class="text-red-500 ml-1">*</span>
                </span>
              </label>
              <input
                id="email"
                v-model="form.email"
                type="email"
                required
                :disabled="loading"
                class="input-field"
                placeholder="usuario@ejemplo.com"
              />
            </div>

            <!-- Password -->
            <div>
              <label for="password" class="block text-sm font-semibold text-slate-700 mb-2">
                <span class="flex items-center">
                  <svg class="w-4 h-4 mr-2 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  Contraseña
                  <span v-if="mode === 'create'" class="text-red-500 ml-1">*</span>
                  <span v-else class="text-slate-500 text-xs ml-2">(dejar vacío para mantener actual)</span>
                </span>
              </label>
              <input
                id="password"
                v-model="form.password"
                type="password"
                :required="mode === 'create'"
                :disabled="loading"
                class="input-field"
                placeholder="••••••••"
              />
            </div>

            <!-- Rol -->
            <div>
              <label for="role" class="block text-sm font-semibold text-slate-700 mb-2">
                <span class="flex items-center">
                  <svg class="w-4 h-4 mr-2 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  Rol
                  <span class="text-red-500 ml-1">*</span>
                </span>
              </label>
              <select
                id="role"
                v-model="form.role"
                required
                :disabled="loading"
                class="input-field"
              >
                <option value="">Seleccione un rol</option>
                <option value="admin">👑 Administrador</option>
                <option value="revisor">👤 Revisor</option>
              </select>
            </div>

            <!-- Modal Footer -->
            <div class="flex justify-end space-x-3 pt-6 border-t border-emerald-100">
              <button
                type="button"
                @click="$emit('close')"
                :disabled="loading"
                class="btn-secondary px-6 py-2 text-sm disabled:opacity-50"
              >
                Cancelar
              </button>
              <button
                type="submit"
                :disabled="!isFormValid || loading"
                class="btn-primary px-6 py-2 text-sm disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center"
              >
                <span v-if="loading" class="mr-2">
                  <svg class="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                </span>
                <span v-else class="mr-2">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path v-if="mode === 'create'" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                {{ loading ? (mode === 'create' ? 'Creando...' : 'Guardando...') : (mode === 'create' ? 'Crear Usuario' : 'Guardar Cambios') }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { User, CreateUserPayload, UpdateUserPayload } from '~/types'

interface Props {
  mode: 'create' | 'edit'
  user?: User | null
}

interface Emits {
  close: []
  save: [payload: CreateUserPayload | UpdateUserPayload]
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

// Form state
const form = reactive<CreateUserPayload>({
  first_name: '',
  last_name: '',
  email: '',
  password: '',
  role: 'revisor' // Default role
})

const loading = ref(false)
const errorMessage = ref('')

// Initialize form with user data in edit mode
watchEffect(() => {
  if (props.mode === 'edit' && props.user) {
    // Use first_name and last_name if available, otherwise split name
    if (props.user.first_name && props.user.last_name) {
      form.first_name = props.user.first_name
      form.last_name = props.user.last_name
    } else if (props.user.name) {
      // Fallback: Split name into first and last name
      const nameParts = props.user.name.split(' ')
      form.first_name = nameParts[0] || ''
      form.last_name = nameParts.slice(1).join(' ') || ''
    } else {
      form.first_name = ''
      form.last_name = ''
    }
    
    form.email = props.user.email
    form.password = ''
    form.role = props.user.role
  } else if (props.mode === 'create') {
    // Reset form for create mode
    form.first_name = ''
    form.last_name = ''
    form.email = ''
    form.password = ''
    form.role = 'revisor'
  }
})

// Form validation
const isFormValid = computed(() => {
  const hasRequiredFields = form.first_name && 
                           form.last_name &&
                           form.email && 
                           form.role &&
                           isValidEmail(form.email)
  
  if (props.mode === 'create') {
    return hasRequiredFields && form.password && form.password.length >= 6
  } else {
    // In edit mode, password is optional
    return hasRequiredFields && (!form.password || form.password.length >= 6)
  }
})

// Email validation helper
function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Handle form submission
async function handleSubmit() {
  loading.value = true
  errorMessage.value = ''
  
  try {
    // Prepare payload
    const payload = { ...form }
    
    console.log('FORM SUBMIT - Payload being sent:', payload)
    
    // For edit mode, remove password if empty
    if (props.mode === 'edit' && !payload.password) {
      delete payload.password
    }
    
    // Emit save event
    emit('save', payload)
  } catch (error: any) {
    console.error('Form submission error:', error)
    errorMessage.value = 'Error al procesar el formulario'
  } finally {
    loading.value = false
  }
}
</script>
