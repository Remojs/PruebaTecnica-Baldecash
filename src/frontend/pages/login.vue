<template>
  <div class="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full space-y-8">
      <!-- Header -->
      <div class="text-center">
        <div class="mx-auto h-20 w-20 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full flex items-center justify-center shadow-xl">
          <span class="text-white font-bold text-3xl">BC</span>
        </div>
        <h2 class="mt-6 text-4xl font-extrabold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
          Iniciar Sesión
        </h2>
        <p class="mt-2 text-lg text-slate-600 font-medium">
          BaldeCash - Sistema de Gestión de Usuarios
        </p>
      </div>

      <!-- Login Form -->
      <div class="card p-8 border-t-4 border-emerald-500">
        <LoginForm />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Disable layout for login page and apply login middleware
definePageMeta({
  layout: false,
  middleware: 'login'
})

// Set page title
useHead({
  title: 'Login',
  meta: [
    { name: 'description', content: 'Iniciar sesión en BaldeCash' }
  ]
})
</script>
