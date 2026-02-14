<script setup lang="ts">
import { ref } from 'vue'
import type { Employee, PaginationMeta as Pagination } from '@/utils/types/employeeType';

const props = defineProps<{
  employees: Employee[]
  loading: boolean
  pagination: Pagination
}>()

// Emits
const emit = defineEmits<{
  search: [query: string]
  changePage: [page: number]
}>()

// Search
const searchQuery = ref('')
let timer: any = null

const onSearchInput = (e: Event) => {
  const value = (e.target as HTMLInputElement).value
  searchQuery.value = value
  
  clearTimeout(timer)
  timer = setTimeout(() => {
    emit('search', value)
  }, 400)
}

// Pagination
const goToPage = (page: number) => {
  emit('changePage', page)
}
</script>

<template>
  <div class="employee-table">
    <!-- Search -->
    <div class="search-box">
      <input
        type="text"
        :value="searchQuery"
        @input="onSearchInput"
        placeholder="Search employees..."
        class="search-input"
      />
    </div>

    <!-- Table -->
    <table>
      <thead>
        <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
        </tr>
      </thead>
      <tbody>
        <!-- Loading -->
        <template v-if="loading">
          <tr v-for="i in 5" :key="i">
                <td><div class="skeleton"></div></td>
                <td><div class="skeleton"></div></td>
                <td><div class="skeleton"></div></td>
          </tr>
        </template>

        <!-- No Data -->
        <tr v-else-if="employees.length === 0">
          <td colspan="3" class="no-data">No employees found</td>
        </tr>

        <!-- Data -->
        <tr v-else v-for="emp in employees" :key="emp.id">
          <td>{{ emp.name }}</td>
          <td>{{ emp.email }}</td>
          <td>{{ emp.department }}</td>
        </tr>
      </tbody>
    </table>

    <!-- Pagination -->
    <div class="pagination">
      <button 
        @click="goToPage(pagination.current_page - 1)"
        :disabled="pagination.current_page === 1 || loading"
      >
        Previous
      </button>
      
      <span>Page {{ pagination.current_page }} of {{ pagination.total_pages }}</span>
      
      <button 
        @click="goToPage(pagination.current_page + 1)"
        :disabled="pagination.current_page === pagination.total_pages || loading"
      >
        Next
      </button>
    </div>
  </div>
</template>

<style scoped>
.search-box {
    max-width: 400px;
    margin-bottom: 2rem;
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
table {
  width: 100%;
  border-collapse: collapse;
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

.no-data {
  text-align: center;
  color: #999;
  padding: 40px;
}

.skeleton {
  height: 16px;
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: loading 1.5s infinite;
  border-radius: 4px;
}

@keyframes loading {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
  margin-top: 20px;
}

.pagination button {
  padding: 8px 16px;
  border: 1px solid #ddd;
  background: white;
  border-radius: 4px;
  cursor: pointer;
}

.pagination button:hover:not(:disabled) {
  background: #f5f5f5;
}

.pagination button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.pagination span {
  color: #666;
  font-size: 14px;
}
</style>