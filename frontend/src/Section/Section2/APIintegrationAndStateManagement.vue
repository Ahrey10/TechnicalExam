<script setup lang="ts">
  import { ref, onMounted, watch } from 'vue'
  import { useEmployeeStore } from '@/stores/useEmployeeStore'
  import { debounce } from 'lodash-es'
  import TaskTitle from '@/component/TaskTitle.vue'

  const employeeStore = useEmployeeStore()
  const searchQuery = ref('')

  const debouncedSearch = debounce(async (query: string) => {
    await employeeStore.getEmployees(query, 1)
  }, 500)

  watch(searchQuery, (newQuery) => {
    debouncedSearch(newQuery)
  })

  onMounted(async () => {
    await employeeStore.getEmployees()
  })

  // const handlePageChange = async (page: number) => {
  //   await employeeStore.goToPage(page, searchQuery.value)
  // }

  const handleNextPage = async () => {
    await employeeStore.nextPage(searchQuery.value)
  }

  const handlePrevPage = async () => {
    await employeeStore.prevPage(searchQuery.value)
  }

  const handlePerPageChange = async (perPage: number) => {
    employeeStore.setPerPage(perPage)
    await employeeStore.getEmployees(searchQuery.value, 1)
  }
</script>

<template>
  <div class="employee-list-page">
    <div class="page-header">
        <TaskTitle title="Task 1: API Integration &amp; State Management"/>
        <div class="search-box">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search employees..."
            class="search-input"
            :disabled="employeeStore.loading"
          />
        </div>
    </div>

    <div v-if="employeeStore.loading" class="loading-state">
      <div class="spinner"></div>
      <p>Loading employees...</p>
    </div>

    <div v-else-if="employeeStore.error" class="error-state">
      <p class="error-message">{{ employeeStore.error }}</p>
      <button @click="employeeStore.getEmployees(searchQuery, 1)" class="retry-button">
        Retry
      </button>
    </div>

    <div v-else-if="!employeeStore.hasEmployees" class="empty-state">
      <p>No employees found</p>
    </div>

    <div v-else class="employee-table-container">
      <table class="employee-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Position</th>
            <th>Department</th>
            <th>Hire Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="employee in employeeStore.data" :key="employee.id">
            <td>{{ employee.id }}</td>
            <td>{{ employee.name }}</td>
            <td>{{ employee.email }}</td>
            <td>{{ employee.position }}</td>
            <td>{{ employee.department }}</td>
            <td>{{ new Date(employee.hire_date!).toLocaleDateString() }}</td>
            <td>
              <span :class="['status-badge', employee.status]">
                {{ employee.status }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>

      <div class="pagination-container">
        <div class="pagination-info">
          Showing {{ employeeStore.pagination.from }} to {{ employeeStore.pagination.to }} 
          of {{ employeeStore.pagination.total }} employees
        </div>

        <div class="pagination-controls">
          <select 
            :value="employeeStore.pagination.per_page" 
            @change="handlePerPageChange(Number(($event.target as HTMLSelectElement).value))"
            class="per-page-select"
          >
            <option :value="10">10 per page</option>
            <option :value="25">25 per page</option>
            <option :value="50">50 per page</option>
            <option :value="100">100 per page</option>
          </select>

          <div class="page-navigation">
            <button
              @click="handlePrevPage"
              :disabled="!employeeStore.hasPrevPage || employeeStore.loading"
              class="nav-button"
            >
              Previous
            </button>

            <span class="page-indicator">
              Page {{ employeeStore.pagination.current_page }} of {{ employeeStore.pagination.total_pages }}
            </span>

            <button
              @click="handleNextPage"
              :disabled="!employeeStore.hasNextPage || employeeStore.loading"
              class="nav-button"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>





<style scoped>
  .employee-list-page {
    padding: 2rem;
    margin: 0 auto;
  }

  .page-header {
    margin-bottom: 2rem;
  }

  .search-box {
    max-width: 400px;
  }

  .search-input {
    width: 100%;
    padding: 0.75rem 1rem;
    border: 1px solid #d1d5db;
    border-radius: 0.5rem;
    font-size: 1rem;
  }

  .search-input:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }

  .search-input:disabled {
    background-color: #f3f4f6;
    cursor: not-allowed;
  }

  .loading-state,
  .error-state,
  .empty-state {
    text-align: center;
    padding: 3rem;
  }

  .spinner {
    width: 3rem;
    height: 3rem;
    border: 4px solid #e5e7eb;
    border-top-color: #3b82f6;
    border-radius: 50%;
    margin: 0 auto 1rem;
    animation: spin 1s linear infinite;
  }

  @keyframes spin {
    to { transform: rotate(360deg); }
  }

  .error-message {
    color: #dc2626;
    margin-bottom: 1rem;
  }

  .retry-button {
    padding: 0.5rem 1rem;
    background-color: #3b82f6;
    color: white;
    border: none;
    border-radius: 0.375rem;
    cursor: pointer;
    font-size: 1rem;
  }

  .retry-button:hover {
    background-color: #2563eb;
  }

  .employee-table-container {
    background: white;
    border-radius: 0.5rem;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    overflow: hidden;
  }

  .employee-table {
    width: 100%;
    border-collapse: collapse;
  }

  .employee-table thead {
    background-color: #f9fafb;
  }

  .employee-table th {
    padding: 1rem;
    text-align: left;
    font-weight: 600;
    color: #374151;
    border-bottom: 1px solid #e5e7eb;
  }

  .employee-table td {
    padding: 1rem;
    border-bottom: 1px solid #e5e7eb;
  }

  .employee-table tbody tr:hover {
    background-color: #f9fafb;
  }

  .status-badge {
    display: inline-block;
    padding: 0.25rem 0.75rem;
    border-radius: 9999px;
    font-size: 0.875rem;
    font-weight: 500;
  }

  .status-badge.active {
    background-color: #d1fae5;
    color: #065f46;
  }

  .status-badge.inactive {
    background-color: #fee2e2;
    color: #991b1b;
  }

  .pagination-container {
    padding: 1rem;
    border-top: 1px solid #e5e7eb;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 1rem;
  }

  .pagination-info {
    color: #6b7280;
    font-size: 0.875rem;
  }

  .pagination-controls {
    display: flex;
    gap: 1rem;
    align-items: center;
  }

  .per-page-select {
    padding: 0.5rem;
    border: 1px solid #d1d5db;
    border-radius: 0.375rem;
    font-size: 0.875rem;
  }

  .page-navigation {
    display: flex;
    gap: 0.5rem;
    align-items: center;
  }

  .nav-button {
    padding: 0.5rem 1rem;
    background-color: white;
    border: 1px solid #d1d5db;
    border-radius: 0.375rem;
    cursor: pointer;
    font-size: 0.875rem;
    color: #374151;
  }

  .nav-button:hover:not(:disabled) {
    background-color: #f9fafb;
    border-color: #9ca3af;
  }

  .nav-button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .page-indicator {
    font-size: 0.875rem;
    color: #6b7280;
    padding: 0 0.5rem;
  }
</style>