export interface Employee {
  id: number
  name: string
  email: string
  position: string
  department: string
  hire_date?: string
  status?: 'Active' | 'Inactive'
}

export interface PaginationMeta {
  current_page: number
  per_page: number
  total: number
  total_pages: number
  from?: number
  to?: number
}

export interface EmployeeResponse {
  data: Employee[]
  meta: PaginationMeta
}

export interface RetryConfig {
  maxAttempts: number
  delay: number
}
