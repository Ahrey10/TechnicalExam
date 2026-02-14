import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Employee, PaginationMeta, EmployeeResponse } from '@/utils/types/employeeType'
import { withRetry } from '@/utils/composable/general'


export const useEmployeeStore = defineStore('employee', () => {
  const data = ref<Employee[]>([])
  const pagination = ref<PaginationMeta>({
    current_page: 1,
    per_page: 10,
    total: 0,
    total_pages: 0,
    from: 0,
    to: 0
  })

  const loading = ref(false)
  const error = ref<string | null>(null)

  const hasEmployees = computed(() => data.value.length > 0)
  const hasNextPage = computed(() => pagination.value.current_page < pagination.value.total_pages)
  const hasPrevPage = computed(() => pagination.value.current_page > 1)


  async function getEmployees(search: string = '', page: number = 1): Promise<void> {
    loading.value = true
    error.value = null

    try {
      const response = await withRetry(async () => {
        const params = new URLSearchParams({
          search,
          page: page.toString(),
          per_page: String(pagination.value.per_page)
        });
        console.log(params.toString());
        
        const res = await fetch(`http://localhost:5000/api/employees?${params}`, {
          method: 'GET',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' }
        })
        if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`)
        return res.json()
      }, { maxAttempts: 3, delay: 1000 })

      const result: EmployeeResponse = response
      data.value = result.data
      pagination.value = result.meta
      console.log(result);
      
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to fetch employees'
      console.error('Error fetching employees:', err)
      data.value = []
    } finally {
      loading.value = false
    }
  }

  async function nextPage(search: string = ''): Promise<void> {
    if (hasNextPage.value) await getEmployees(search, pagination.value.current_page + 1)
  }

  async function prevPage(search: string = ''): Promise<void> {
    if (hasPrevPage.value) await getEmployees(search, pagination.value.current_page - 1)
  }

  async function goToPage(page: number, search: string = ''): Promise<void> {
    if (page >= 1 && page <= pagination.value.total_pages) await getEmployees(search, page)
  }

  function setPerPage(perPage: number): void {
    pagination.value.per_page = perPage
  }

  function resetStore(): void {
    data.value = []
    pagination.value = { current_page: 1, per_page: 10, total: 0, total_pages: 0, from: 0, to: 0 }
    loading.value = false
    error.value = null
  }

  return {
    data,
    pagination,
    loading,
    error,
    hasEmployees,
    hasNextPage,
    hasPrevPage,
    getEmployees,
    nextPage,
    prevPage,
    goToPage,
    setPerPage,
    resetStore
  }
});