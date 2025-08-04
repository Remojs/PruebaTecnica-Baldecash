// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  
  // Modules
  modules: [
    '@pinia/nuxt',
    '@vueuse/nuxt',
    '@vee-validate/nuxt'
  ],

  // PostCSS configuration
  postcss: {
    plugins: {
      '@tailwindcss/postcss': {},
      autoprefixer: {},
    },
  },

  // CSS configuration  
  css: ['~/assets/css/custom.css'],

  // Server-side rendering
  ssr: true,

  // TypeScript configuration
  typescript: {
    strict: false,
    typeCheck: false
  },

  // Runtime config for environment variables
  runtimeConfig: {
    public: {
      apiUrl: process.env.API_URL || 'http://localhost:8000/api'
    }
  },

  // Pinia configuration
  pinia: {
    storesDirs: ['./stores/**']
  },

  // VeeValidate configuration
  veeValidate: {
    autoImports: true
  }
})
