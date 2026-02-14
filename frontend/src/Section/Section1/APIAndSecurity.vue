<script setup lang="ts">
import TaskTitle from '@/component/TaskTitle.vue';
import { shallowRef } from 'vue'

const questions = shallowRef([
  {
    id: 1,
    question: 'Show how you would implement Axios token refresh when an API returns 401.',
    answer: 'When user1 logs in, both a short-lived JWT token and a long-lived refresh token are created. I will save both tokens in the global state, such as using Pinia. I will also create a response interceptor to handle 401 Unauthorized errors. When the short-lived token expires and a 401 is returned, the interceptor will use the refresh token to request a new short-lived token from the server. Once the new token is returned, it will be updated in the store or global state, ensuring that subsequent API requests continue to work without requiring the user to log in again.',
    code: `api.interceptors.response.use(
  response => response,
  async (error) => {
    const authStore = useAuthStore()
    const originalRequest = error.config

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true

      try {
        const { data } = await axios.post(
          'https://api.example.com/auth/refresh',
          { refreshToken: authStore.refreshToken }
        )

        authStore.setTokens(data.accessToken, data.refreshToken)

        originalRequest.headers.Authorization = \`Bearer \${data.accessToken}\`
        return api(originalRequest)

      } catch (refreshError) {
        authStore.logout()
        return Promise.reject(refreshError)
      }
    }

    return Promise.reject(error)
  }
)`
  },
  {
    id: 2,
    question: 'What is the difference between v-if vs v-show?',
    answer: 'The difference between the two is that v-if only renders the element in the DOM if the condition is true, and destroys it when the condition is false. In contrast, v-show always keeps the element in the DOM regardless of the condition, and simply toggles its visibility using CSS like (display: none) when the condition is false.'
  },
  {
    id: 3,
    question: 'What is the difference between computed vs watch?',
    answer: 'For me computed is used when you need to calculate or derive a value from reactive data. It returns a value and is cached, updating only when its dependencies change. Watch is used when you want to perform other logic or side effects whenever reactive data changes. It does not return a value and runs each time the watched data changes.'
  },
  {
    id: 4,
    question: 'Explain CORS and how it affects frontend API requests.',
    answer: 'CORS is one of the important in browser security because it has a feature that only lets a frontend access a backend if the backend allows its origin. If the backend doesn\'t allow it, the browser blocks the response, so the frontend can\'t read the data.'
  },
  {
    id: 5,
    question: 'How would you secure frontend routes for role-based access?',
    answer: 'I don\'t have much experience with role-based access yet, but my approach would be: First, create a store or global state (for example using Pinia) to store the logged-in user\'s details, including their role. Second, add role information to each route using meta or middleware, so the route knows which role can access it. Third, use a middleware or router guard to check the user\'s role before allowing access to the route.'
  }
]);

</script>

<template>
  <div class="container">
    <TaskTitle title="2. API &amp; Security"/>

    <div class="card" v-for="item in questions" :key="item.id">
      <h3 class="question">{{ item.question }}</h3>
      <p class="answer">{{ item.answer }}</p>
      
      <div v-if="item.code" class="code-block">
        <pre><code>{{ item.code }}</code></pre>
      </div>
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

.code-block {
  margin-top: 20px;
  background: #1f2937;
  border-radius: 8px;
  padding: 20px;
  overflow-x: auto;
}

.code-block pre {
  margin: 0;
  font-family: 'Courier New', monospace;
  font-size: 14px;
  line-height: 1.6;
}

.code-block code {
  color: #10b981;
}
</style>