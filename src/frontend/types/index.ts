// Types for the authentication system
export interface User {
  id: number
  first_name: string
  last_name: string
  name?: string // For backward compatibility
  full_name?: string
  email: string
  role: 'admin' | 'revisor'
  created_at: string
  updated_at: string
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface LoginResponse {
  user: User
  token: string
  message: string
}

export interface RegisterData {
  name: string
  email: string
  password: string
  password_confirmation?: string
  role: 'admin' | 'revisor'
}

export interface CreateUserPayload {
  first_name: string
  last_name: string
  email: string
  password: string
  role: 'admin' | 'revisor'
}

export interface UpdateUserPayload {
  first_name: string
  last_name: string
  email: string
  password?: string
  role: 'admin' | 'revisor'
}

export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  message?: string
  errors?: Record<string, string[]>
}

export interface PaginatedResponse<T> {
  data: T[]
  current_page: number
  last_page: number
  per_page: number
  total: number
  from: number
  to: number
}

// Form validation types
export interface ValidationError {
  field: string
  message: string
}

// Modal types
export interface ModalProps {
  show: boolean
  title: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
}

// Table types
export interface TableColumn {
  key: string
  label: string
  sortable?: boolean
  width?: string
}

export interface TableAction {
  label: string
  icon?: string
  type: 'edit' | 'delete' | 'view'
  handler: (item: any) => void
}

// State types for stores
export interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
}

export interface UsersState {
  users: User[]
  currentUser: User | null
  isLoading: boolean
  pagination: {
    currentPage: number
    lastPage: number
    perPage: number
    total: number
  }
}
