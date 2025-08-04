<template>
  <div class="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 py-8">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Header -->
      <div class="mb-8">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              Crear Usuario
            </h1>
            <p class="mt-2 text-slate-600">Agregar un nuevo usuario al sistema</p>
          </div>
          
          <NuxtLink
            to="/users"
            class="inline-flex items-center px-4 py-2 rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 hover:border-slate-400 transition-all duration-200 shadow-sm"
          >
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Volver
          </NuxtLink>
        </div>
      </div>

      <!-- Form -->
      <div class="bg-white shadow-lg rounded-xl border border-slate-200 overflow-hidden">
        <div class="p-8">
          <UserForm
            mode="create"
            @close="$router.push('/users')"
            @save="handleSave"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { CreateUserPayload } from '~/types'

definePageMeta({
  middleware: 'admin'
})

const router = useRouter()
const { createUser } = useUsers()

const handleSave = async (userData: CreateUserPayload) => {
  console.log('Saving user:', userData)
  
  try {
    const result = await createUser(userData)
    
    if (result.success) {
      await router.push('/users')
    } else {
      console.error('Error creating user:', result.message)
      // You can add a toast notification here
    }
  } catch (error) {
    console.error('Error saving user:', error)
  }
}
</script>
