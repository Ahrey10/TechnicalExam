export interface Employee {
  id: number
  name: string
  email: string
  position: string
  department: string
  hire_date: string
  status: 'Active' | 'Inactive'
}