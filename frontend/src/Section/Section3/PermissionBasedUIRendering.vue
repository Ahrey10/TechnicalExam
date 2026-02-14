<script setup lang="ts">
import { usePermission } from '@/utils/composable/usePermission'
import { onMounted } from 'vue'
import TaskTitle from '@/component/TaskTitle.vue'

const { can, canAny, canAll, setPermissions } = usePermission()

const login = async () => {
  const response = await fetch('/api/login')
  const data = await response.json()
  
  setPermissions(data.permissions)
}

onMounted(() => {
    setPermissions(['employee.view', 'employee.update', 'payroll.view'])
});

</script>

<template>
  <div class="container">
    <TaskTitle title="Task 3: Permission-Based UI Rendering"/>
    <div class="button-group">
      <button v-if="can('employee.view')" class="btn btn-blue">View Employees</button>
      <button v-if="can('employee.update')" class="btn btn-green">Edit Employee</button>
      <button v-if="can('employee.delete')" class="btn btn-red">Delete Employee</button>
      <button v-if="canAny(['employee.update', 'employee.delete'])" class="btn btn-purple">
        Manage (update OR delete)
      </button>
      <button v-if="canAll(['employee.view', 'employee.update'])" class="btn btn-yellow">
        Edit Profile (view AND update)
      </button>
    </div>
    
    <nav class="nav">
      <a v-if="can('dashboard.view')" href="/dashboard">Dashboard</a>
      <a v-if="can('employee.view')" href="/employees">Employees</a>
      <a v-if="can('payroll.view')" href="/payroll">Payroll</a>
      <a v-if="can('settings.view')" href="/settings">Settings</a>
    </nav>
  </div>
</template>



<style scoped>
/* Container */
.container {
  padding: 2rem;
}

/* Buttons */
.button-group {
  margin-bottom: 20px;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.btn {
  padding: 10px 16px;
  border: none;
  border-radius: 6px;
  color: white;
  font-weight: bold;
  cursor: pointer;
  transition: background-color 0.3s, transform 0.1s;
}

.btn:hover {
  transform: translateY(-2px);
}

/* Button Colors */
.btn-blue { background-color: #3498db; }
.btn-blue:hover { background-color: #2980b9; }

.btn-green { background-color: #2ecc71; }
.btn-green:hover { background-color: #27ae60; }

.btn-red { background-color: #e74c3c; }
.btn-red:hover { background-color: #c0392b; }

.btn-purple { background-color: #9b59b6; }
.btn-purple:hover { background-color: #8e44ad; }

.btn-yellow { background-color: #f1c40f; color: #2c3e50; }
.btn-yellow:hover { background-color: #d4ac0d; }

/* Navigation */
.nav {
  display: flex;
  gap: 15px;
  border-top: 1px solid #ccc;
  padding-top: 10px;
}

.nav a {
  text-decoration: none;
  color: #555;
  font-weight: 500;
  transition: color 0.3s;
}

.nav a:hover {
  color: #3498db;
}
</style>