<script setup lang="ts">
import { shallowRef } from 'vue'
import TaskTitle from '@/component/TaskTitle.vue';

const firstQuestions = shallowRef([
  {
    id: 1,
    question: 'Explain the difference between state management using Vuex/Pinia vs local component state.',
    answer: 'The difference between the two is that local component state is used only within the component itself, while Vuex or Pinia manages global state that can be shared across different components. Using Vuex or Pinia helps avoid prop drilling by providing a centralized store for data that multiple components may need. In short, local component state is for component-specific data, whereas Vuex or Pinia is used for global, shared state.'
  },
  {
    id: 2,
    question: 'How would you structure a modular FE codebase for a large HRIS system with multiple modules (e.g., Attendance, Payroll, Employee)?',
    answer: 'First, I will create the main folders for the frontend project: app, modules, shared, services, store, pages, error handling, and routes. The app folder will contain the global setup for the application, such as layouts, providers, and configurations that are used across all modules. Inside the modules folder, I will create a separate folder for each module, and within each module, I will have a components folder to hold module-specific components. For reusable resources, I will use the shared folder to organize subfolders for components, hooks or composables, utility functions, and types, so that these can be easily accessed across multiple modules. The pages folder will contain the main views or page-level components for each module. The services folder will hold all API-related logic and external service calls. The store folder will manage global state, such as using Pinia, to share data across modules. Finally, the routes folder will contain route definitions for each module, keeping navigation modular and organized.'
  },
  {
    id: 3,
    question: 'What is the purpose of composables in Nuxt 3 and when should they be used?',
    answer: 'A composable is used to create a reusable function that can be shared across different parts of the application. For me, it is similar to a custom hook in React.js. Composables help developers avoid repetitive code and, in short, allow us to apply the DRY (Don\'t Repeat Yourself) principle effectively.'
  },
  {
    id: 4,
    question: 'How do you prevent unnecessary re-renders in Vue components?',
    answer: 'To prevent unnecessary re-renders in Vue, the first step is to identify all reactive data and determine whether the component actually needs to react when that data changes. If not, I will convert it to non-reactive data. I will also review the component structure to ensure it is optimized, such as using the correct key when looping over elements or components. Additionally, I will implement debounce where necessary, especially for functions that trigger API requests, to delay execution and reduce excessive re-renders.'
  }
]);
</script>

<template>
  <div class="container">
    <TaskTitle title="1. Architecture &amp; Best Practices"/>
    <div class="card" v-for="item in firstQuestions" :key="item.id">
      <h3 class="question">{{ item.question }}</h3>
      <p class="answer">{{ item.answer }}</p>
    </div>

  </div>
</template>

<style scoped>
.container {
  padding: 2rem;
}

.card {
  background: white;
  border-radius: 12px;
  padding: 28px;
  margin-bottom: 24px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e5e7eb;
  transition: all 0.2s;
}

.card:hover {
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transform: translateY(-2px);
}

.question {
  font-size: 18px;
  font-weight: 600;
  color: #111827;
  margin-bottom: 16px;
  line-height: 1.4;
}

.answer {
  font-size: 16px;
  color: #4b5563;
  line-height: 1.7;
  margin: 0;
}
</style>