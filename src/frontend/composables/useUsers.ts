import type { User, CreateUserPayload, UpdateUserPayload } from '~/types'

export function useUsers() {
  const { $api } = useNuxtApp()
  const users = ref<User[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  /**
   * Fetch all users from the API
   */
  async function fetchAll() {
    loading.value = true
    error.value = null
    
    try {
      const response = await $api.get('/users')
      const usersData = response.data?.data || response.data || []
      
      // Map backend fields to frontend format
      users.value = Array.isArray(usersData) ? usersData.map((user: any) => ({
        ...user,
        name: user.full_name || `${user.first_name} ${user.last_name}`.trim()
      })) : []
      
      console.log('Users fetched successfully:', users.value)
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Error fetching users'
      console.error('Error fetching users:', err)
      users.value = [] // Ensure it's always an array
    } finally {
      loading.value = false
    }
  }

  /**
   * Create a new user
   */
  async function createUser(payload: CreateUserPayload): Promise<{ success: boolean; message?: string }> {
    loading.value = true
    error.value = null

    try {
      const response = await $api.post('/users', payload)
      const userData = response.data?.data || response.data
      
      // Map backend fields to frontend format and add to list
      const newUser = {
        ...userData,
        name: userData.full_name || `${userData.first_name} ${userData.last_name}`.trim()
      }
      
      users.value.push(newUser)
      
      console.log('User created successfully:', newUser)
      return { success: true, message: 'Usuario creado exitosamente' }
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Error creating user'
      console.error('Error creating user:', err)
      return { 
        success: false, 
        message: err.response?.data?.message || 'Error al crear usuario' 
      }
    } finally {
      loading.value = false
    }
  }

  /**
   * Update an existing user
   */
  async function updateUser(id: number, payload: UpdateUserPayload): Promise<{ success: boolean; message?: string }> {
    loading.value = true
    error.value = null

    console.log('useUsers updateUser - ID:', id, 'Payload:', payload)

    try {
      const response = await $api.put(`/users/${id}`, payload)
      console.log('useUsers updateUser - Backend response:', response.data)
      const userData = response.data?.data || response.data
      
      // Map backend fields to frontend format
      const updatedUser = {
        ...userData,
        name: userData.full_name || `${userData.first_name} ${userData.last_name}`.trim()
      }
      
      // Update the user in the list
      const index = users.value.findIndex(user => user.id === id)
      if (index !== -1) {
        users.value[index] = updatedUser
      }
      
      console.log('User updated successfully:', updatedUser)
      return { success: true, message: 'Usuario actualizado exitosamente' }
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Error updating user'
      console.error('Error updating user:', err)
      return { 
        success: false, 
        message: err.response?.data?.message || 'Error al actualizar usuario' 
      }
    } finally {
      loading.value = false
    }
  }

  /**
   * Delete a user (soft delete)
   */
  async function deleteUser(id: number): Promise<{ success: boolean; message?: string }> {
    loading.value = true
    error.value = null

    try {
      await $api.delete(`/users/${id}`)
      
      // Remove the user from the list
      users.value = users.value.filter(user => user.id !== id)
      
      return { success: true, message: 'Usuario eliminado exitosamente' }
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Error deleting user'
      console.error('Error deleting user:', err)
      return { 
        success: false, 
        message: err.response?.data?.message || 'Error al eliminar usuario' 
      }
    } finally {
      loading.value = false
    }
  }

  return {
    users: readonly(users),
    loading: readonly(loading),
    error: readonly(error),
    fetchAll,
    createUser,
    updateUser,
    deleteUser
  }
}
