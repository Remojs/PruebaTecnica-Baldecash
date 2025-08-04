<template>
  <div class="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
    <!-- Hero Section -->
    <div class="flex items-center justify-center min-h-screen relative overflow-hidden">
      <!-- Background decoration -->
      <div class="absolute inset-0 overflow-hidden">
        <div class="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-emerald-400/20 to-teal-400/20 rounded-full blur-3xl"></div>
        <div class="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-teal-400/20 to-cyan-400/20 rounded-full blur-3xl"></div>
      </div>
      
      <div class="relative text-center max-w-4xl mx-auto px-4">
        <!-- Logo -->
        <div class="flex justify-center mb-8">
          <div class="h-24 w-24 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full flex items-center justify-center shadow-2xl ring-4 ring-white/50">
            <span class="text-white font-bold text-4xl">BC</span>
          </div>
        </div>
        
        <!-- Main Title -->
        <h1 class="text-6xl font-bold mb-4">
          <span class="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
            BaldeCash
          </span>
        </h1>
        
        <!-- Subtitle -->
        <p class="text-2xl text-slate-600 mb-8 font-medium">
          Sistema de Gestión de Usuarios
        </p>
        
        <!-- Description -->
        <p class="text-lg text-slate-500 mb-12 max-w-2xl mx-auto leading-relaxed">
          Plataforma moderna para la administración eficiente de usuarios con controles de acceso basados en roles, 
          interface intuitiva y funcionalidades completas de CRUD.
        </p>
        
        <!-- Action Buttons -->
        <div class="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <NuxtLink 
            to="/login" 
            class="btn-primary text-xl px-8 py-4 flex items-center"
          >
            <svg class="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
            </svg>
            Iniciar Sesión
          </NuxtLink>
          
          <NuxtLink 
            to="/users" 
            class="btn-secondary text-xl px-8 py-4 flex items-center"
          >
            <svg class="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
            </svg>
            Ver Usuarios
          </NuxtLink>
        </div>
        
        <!-- Features Grid -->
        <div class="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <!-- Feature 1 -->
          <div class="card p-6 text-center">
            <div class="bg-gradient-to-br from-emerald-100 to-teal-100 rounded-full h-16 w-16 mx-auto mb-4 flex items-center justify-center">
              <svg class="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-slate-800 mb-2">Seguridad</h3>
            <p class="text-slate-600">Autenticación robusta y control de acceso basado en roles.</p>
          </div>
          
          <!-- Feature 2 -->
          <div class="card p-6 text-center">
            <div class="bg-gradient-to-br from-teal-100 to-cyan-100 rounded-full h-16 w-16 mx-auto mb-4 flex items-center justify-center">
              <svg class="w-8 h-8 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-slate-800 mb-2">Velocidad</h3>
            <p class="text-slate-600">Interface rápida y responsiva construida con Nuxt 3.</p>
          </div>
          
          <!-- Feature 3 -->
          <div class="card p-6 text-center">
            <div class="bg-gradient-to-br from-cyan-100 to-blue-100 rounded-full h-16 w-16 mx-auto mb-4 flex items-center justify-center">
              <svg class="w-8 h-8 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-slate-800 mb-2">Fácil de Usar</h3>
            <p class="text-slate-600">Diseño intuitivo y experiencia de usuario optimizada.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Set page title
useHead({
  title: 'Inicio',
  meta: [
    { name: 'description', content: 'Sistema de gestión de usuarios BaldeCash' }
  ]
})

// Auto-redirect to users page if authenticated
const authStore = useAuthStore()

// Initialize auth first
if (process.client) {
  authStore.initializeAuth()
  
  // If user is authenticated, redirect to users
  if (authStore.isAuthenticated) {
    await navigateTo('/users')
  }
}
</script>
