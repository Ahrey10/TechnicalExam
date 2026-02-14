<script setup lang="ts">
import { ref, onMounted } from 'vue'
import EmployeeTable from '@/component/EmployeeTable.vue'
import TaskTitle from '@/component/TaskTitle.vue';

const employees = ref([])
const loading = ref(false);
const pagination = ref({
    current_page: 1,
    per_page: 10,
    total: 0,
    total_pages: 0
})

const fetchEmployees = async (search = '', page = 1) => {
    loading.value = true;
    setTimeout( async () => {
        try {
            const res = await fetch(`http://localhost:5000/api/employees?search=${search}&page=${page}&per_page=10`)
            const data = await res.json()
            employees.value = data.data
            pagination.value = data.meta
        } catch (error) {
            console.error(error);
        } finally {
            loading.value = false;
        }
    },1000);
   
}

const handleSearch = (query: string) => {
    fetchEmployees(query, 1)
}

const handlePageChange = (page: number) => {
    fetchEmployees('', page)
}

onMounted(() => {
    fetchEmployees()
});
</script>

<template>
  <div class="page">
    <TaskTitle title="Task 2: Component Implementation"/>
    <EmployeeTable
      :employees="employees"
      :loading="loading"
      :pagination="pagination"
      @search="handleSearch"
      @change-page="handlePageChange"
    />
  </div>
</template>

<style scoped>
    .page {
       padding: 2rem;
    }
</style>