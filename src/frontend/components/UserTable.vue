<template>
  <div class="card">
    <!-- Loading State -->
    <div v-if="loading" class="p-12 text-center">
      <div class="relative">
        <div class="animate-spin rounded-full h-12 w-12 border-4 border-emerald-200 border-t-emerald-600 mx-auto"></div>
        <div class="absolute inset-0 flex items-center justify-center">
          <div class="animate-pulse h-3 w-3 bg-emerald-500 rounded-full"></div>
        </div>
      </div>
      <p class="mt-4 text-lg font-medium text-slate-600">Cargando usuarios...</p>
    </div>

    <!-- Empty State -->
    <div v-else-if="!users.length" class="p-12 text-center">
      <div class="bg-gradient-to-br from-emerald-100 to-teal-100 rounded-full h-24 w-24 mx-auto flex items-center justify-center mb-4">
        <svg class="h-12 w-12 text-emerald-600" stroke="currentColor" fill="none" viewBox="0 0 48 48">
          <path d="M34 40h10v-4a6 6 0 00-10.712-3.714M34 40H14m20 0v-4a9.971 9.971 0 00-.712-3.714M14 40H4v-4a6 6 0 0110.713-3.714M14 40v-4c0-1.313.253-2.566.713-3.714m0 0A10.003 10.003 0 0124 26c4.21 0 7.813 2.602 9.288 6.286M30 14a6 6 0 11-12 0 6 6 0 0112 0zm12 6a4 4 0 11-8 0 4 4 0 018 0zm-28 0a4 4 0 11-8 0 4 4 0 018 0z" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </div>
      <h3 class="text-xl font-semibold text-slate-800">No hay usuarios</h3>
      <p class="mt-2 text-lg text-slate-600">Comience creando un nuevo usuario.</p>
    </div>

    <!-- Users Table -->
    <div v-else>
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-emerald-200">
          <thead class="bg-gradient-to-r from-emerald-50 to-teal-50">
            <tr>
              <th scope="col" class="px-6 py-4 text-left text-sm font-bold text-emerald-800 uppercase tracking-wider">
                ID
              </th>
              <th scope="col" class="px-6 py-4 text-left text-sm font-bold text-emerald-800 uppercase tracking-wider">
                Usuario
              </th>
              <th scope="col" class="px-6 py-4 text-left text-sm font-bold text-emerald-800 uppercase tracking-wider">
                Correo
              </th>
              <th scope="col" class="px-6 py-4 text-left text-sm font-bold text-emerald-800 uppercase tracking-wider">
                Rol
              </th>
              <th scope="col" class="px-6 py-4 text-left text-sm font-bold text-emerald-800 uppercase tracking-wider">
                Fecha de registro
              </th>
              <th scope="col" class="px-6 py-4 text-right text-sm font-bold text-emerald-800 uppercase tracking-wider">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-emerald-100">
            <tr v-for="user in users" :key="user.id" class="hover:bg-gradient-to-r hover:from-emerald-50 hover:to-teal-50 transition-all duration-200">
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="text-sm font-bold text-slate-800 bg-emerald-100 px-2 py-1 rounded-full">
                  #{{ user.id }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center">
                  <div class="h-8 w-8 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full flex items-center justify-center mr-3">
                    <span class="text-white text-sm font-bold">
                      {{ (user.first_name || user.name || 'U').charAt(0).toUpperCase() }}
                    </span>
                  </div>
                  <div>
                    <div class="text-sm font-semibold text-slate-800">
                      {{ user.full_name || user.name || `${user.first_name || ''} ${user.last_name || ''}`.trim() || 'Sin nombre' }}
                    </div>
                    <div class="text-xs text-slate-500">
                      ID: {{ user.id }}
                    </div>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center">
                  <svg class="w-4 h-4 text-emerald-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                  </svg>
                  <span class="text-sm text-slate-700">{{ user.email }}</span>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span 
                  :class="getRoleBadgeClass(user.role)"
                  class="inline-flex items-center px-3 py-1 text-sm font-semibold rounded-full"
                >
                  <svg class="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path v-if="user.role === 'admin'" fill-rule="evenodd" d="M9.504 1.132a1 1 0 01.992 0l1.75 1a1 1 0 11-.992 1.736L10 3.152l-1.254.716a1 1 0 11-.992-1.736l1.75-1zM5.618 4.504a1 1 0 01-.372 1.364L5.016 6l.23.132a1 1 0 11-.992 1.736L4 7.723V8a1 1 0 01-2 0V6a.996.996 0 01.52-.878l1.734-.99a1 1 0 011.364.372zm8.764 0a1 1 0 011.364-.372l1.733.99A1.002 1.002 0 0118 6v2a1 1 0 11-2 0v-.277l-.254.145a1 1 0 11-.992-1.736l.23-.132-.23-.132a1 1 0 01-.372-1.364zm-7 4a1 1 0 011.364-.372L10 8.848l1.254-.716a1 1 0 11.992 1.736L11 10.58V12a1 1 0 11-2 0v-1.42l-1.246-.712a1 1 0 01-.372-1.364zM3 11a1 1 0 011 1v1.42l1.246.712a1 1 0 11-.992 1.736l-1.75-1A1 1 0 012 14v-2a1 1 0 011-1zm14 0a1 1 0 011 1v2a1 1 0 01-.504.868l-1.75 1a1 1 0 11-.992-1.736L16 13.42V12a1 1 0 011-1zm-9.618 5.504a1 1 0 011.364-.372l.254.145V16a1 1 0 112 0v.277l.254-.145a1 1 0 11.992 1.736l-1.735.992a.995.995 0 01-1.022 0l-1.735-.992a1 1 0 01-.372-1.364z" clip-rule="evenodd" />
                    <path v-else fill-rule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd" />
                  </svg>
                  {{ getRoleLabel(user.role) }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                {{ formatDate(user.created_at) }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <div class="flex justify-end space-x-2">
                  <!-- Edit Button - Only for users with edit permissions -->
                  <button
                    v-if="props.canEdit"
                    @click="$emit('edit', user)"
                    class="inline-flex items-center px-3 py-2 text-sm font-medium text-emerald-600 bg-emerald-50 hover:bg-emerald-100 hover:text-emerald-700 border border-emerald-200 rounded-lg transition-all duration-200 hover:shadow-md"
                    title="Editar usuario"
                  >
                    <svg class="h-4 w-4 mr-1" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Editar
                  </button>
                  
                  <!-- Delete Button - Only for users with delete permissions -->
                  <button
                    v-if="props.canDelete"
                    @click="$emit('delete', user)"
                    class="inline-flex items-center px-3 py-2 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 hover:text-red-700 border border-red-200 rounded-lg transition-all duration-200 hover:shadow-md"
                    title="Eliminar usuario"
                  >
                    <svg class="h-4 w-4 mr-1" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    Eliminar
                  </button>

                  <!-- Message for users without permissions -->
                  <div v-if="!props.canEdit && !props.canDelete" class="text-sm text-slate-500 italic">
                    Solo lectura
                  </div>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Users Count -->
      <div class="bg-white px-4 py-3 border-t border-gray-200 sm:px-6">
        <div class="flex items-center justify-between">
          <div class="text-sm text-gray-700">
            Mostrando <span class="font-medium">{{ users.length }}</span> usuario(s)
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { User } from '~/types'

interface Props {
  users: User[]
  loading: boolean
  canEdit?: boolean
  canDelete?: boolean
}

interface Emits {
  edit: [user: User]
  delete: [user: User]
}

const props = defineProps<Props>()
defineEmits<Emits>()

// Helper functions
function getRoleBadgeClass(role: string): string {
  switch (role) {
    case 'admin':
      return 'bg-gradient-to-r from-emerald-100 to-green-100 text-emerald-800 border border-emerald-200'
    case 'revisor':
      return 'bg-gradient-to-r from-teal-100 to-cyan-100 text-teal-800 border border-teal-200'
    default:
      return 'bg-gradient-to-r from-slate-100 to-gray-100 text-slate-800 border border-slate-200'
  }
}

function getRoleLabel(role: string): string {
  switch (role) {
    case 'admin':
      return 'Administrador'
    case 'revisor':
      return 'Revisor'
    default:
      return 'Usuario'
  }
}

function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}
</script>
