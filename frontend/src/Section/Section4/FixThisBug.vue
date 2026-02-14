<!-- NEW FIXED BUGS -->
<script setup lang="ts">
import { ref, watch } from 'vue'
import TaskTitle from '@/component/TaskTitle.vue'

interface Employee {
  ID: number
  name: string
}

const search = ref('');
const employees = ref<Employee[]>([]);


function debounce(fn: Function, delay = 300) {
  let timeout: number;
  return (...args: any[]) => {
    clearTimeout(timeout);
    timeout = window.setTimeout(() => fn(...args), delay);
  }
}

const fetchEmployees = async () => {
  try {
    const res = await fetch(`http://localhost:5000/api/employees?search=${search.value}`);
    if (!res.ok) throw new Error('Failed to fetch employees');
    const data: { data: Employee[] } = await res.json();
    employees.value = data.data;
  } catch (err) {
    console.error(err);
    employees.value = [];
  }
}

watch(search, debounce(fetchEmployees, 300), { immediate: true });
</script>

<template>
  <div class="container">
    <TaskTitle title="Task 4: Fix This Bug"/>
    <input v-model="search" placeholder="Search employees" />
    <div v-for="emp in employees" :key="emp.ID">
      {{ emp.name }}
    </div>
  </div>
</template>


<style scoped>
  .container {
    padding: 2rem;
  }
</style>



<!-- OLD AND HAS BUGS -->
<!-- <template>
  <div v-for="emp in employees" :key="emp.id">
    {{ emp.full_name }}
  </div>
</template>

<script setup>
import { ref, watch } from 'vue';

const search = ref('');
const employees = ref([]);

watch(search, async () => {
  const res = await fetch(`/api/employees?search=${search.value}`);
  employees.value = res.data; // ❌ TypeError: res.data is undefined
});
</script> -->