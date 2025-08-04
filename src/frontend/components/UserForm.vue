<template>
  <div class="max-w-2xl mx-auto">
    <!-- Header -->
    <div class="mb-6">
      <h2 class="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
        {{ mode === 'create' ? 'Crear Nuevo Usuario' : 'Editar Usuario' }}
      </h2>
      <p class="text-slate-600 mt-1">
        {{ mode === 'create' ? 'Complete el formulario para agregar un nuevo usuario' : 'Modifique los campos necesarios' }}
      </p>
    </div>

    <!-- Form -->
    <form @submit.prevent="handleSave" class="space-y-6">
      <!-- First Name -->
      <div>
        <label for="first_name" class="block text-sm font-semibold text-slate-700 mb-2">
          <span class="flex items-center">
            <svg class="w-4 h-4 mr-2 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            Nombre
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
          placeholder="Nombre del usuario"
        />
      </div>

      <!-- Last Name -->
      <div>
        <label for="last_name" class="block text-sm font-semibold text-slate-700 mb-2">
          <span class="flex items-center">
            <svg class="w-4 h-4 mr-2 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            Apellido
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
          placeholder="Apellido del usuario"
        />
      </div>

      <!-- Email -->
      <div>
        <label for="email" class="block text-sm font-semibold text-slate-700 mb-2">
          <span class="flex items-center">
            <svg class="w-4 h-4 mr-2 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
            </svg>
            Email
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
          :placeholder="mode === 'create' ? 'Contraseña del usuario' : 'Nueva contraseña (opcional)'"
        />
      </div>

      <!-- Role -->
      <div>
        <label for="role" class="block text-sm font-semibold text-slate-700 mb-2">
          <span class="flex items-center">
            <svg class="w-4 h-4 mr-2 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.031 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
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

      <!-- Form Footer -->
      <div class="flex justify-end space-x-3 pt-6 border-t border-slate-200">
        <button
          type="button"
          @click="$emit('close')"
          :disabled="loading"
          class="px-6 py-2 text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors border border-slate-300"
        >
          Cancelar
        </button>
        <button
          type="submit"
          :disabled="loading || !isFormValid"
          class="px-8 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-lg hover:from-emerald-600 hover:to-teal-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-md hover:shadow-lg flex items-center"
        >
          <svg v-if="loading" class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          {{ loading ? 'Guardando...' : (mode === 'create' ? 'Crear Usuario' : 'Actualizar Usuario') }}
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import type { User, CreateUserPayload, UpdateUserPayload } from '~/types'

interface Props {
  mode: 'create' | 'edit'
  user?: User | null
  loading?: boolean
}

interface Emits {
  save: [userData: CreateUserPayload | UpdateUserPayload]
  close: []
}

const props = withDefaults(defineProps<Props>(), {
  user: null,
  loading: false
})

const emit = defineEmits<Emits>()

// Form state
const form = reactive<CreateUserPayload>({
  first_name: '',
  last_name: '',
  email: '',
  password: '',
  role: undefined as any // Allow undefined initially
})

// Initialize form with user data for edit mode
watch(() => props.user, (newUser) => {
  if (newUser && props.mode === 'edit') {
    // Parse name if it exists, otherwise use empty strings
    const nameParts = newUser.name?.split(' ') || ['', '']
    form.first_name = nameParts[0] || ''
    form.last_name = nameParts.slice(1).join(' ') || ''
    form.email = newUser.email
    form.role = newUser.role
    form.password = '' // Never pre-fill password
  } else if (props.mode === 'create') {
    // Reset form for create mode
    form.first_name = ''
    form.last_name = ''
    form.email = ''
    form.password = ''
    form.role = 'revisor'
  }
}, { immediate: true })

// Form validation
const isFormValid = computed(() => {
  const baseValidation = form.first_name.trim() !== '' && 
                        form.last_name.trim() !== '' && 
                        form.email.trim() !== '' && 
                        (form.role === 'admin' || form.role === 'revisor')
  
  if (props.mode === 'create') {
    return baseValidation && form.password.trim() !== ''
  }
  
  return baseValidation
})

// Handle form submission
const handleSave = async () => {
  if (!isFormValid.value) return

  console.log('Saving user:', form)
  
  const userData = { ...form }
  
  // For edit mode, only include password if it's not empty
  if (props.mode === 'edit' && !userData.password.trim()) {
    delete (userData as any).password
  }

  emit('save', userData)
}
</script>
