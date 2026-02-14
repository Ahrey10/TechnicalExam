<script setup lang="ts">
import { shallowRef } from 'vue'
import TaskTitle from '@/component/TaskTitle.vue';

const questions = shallowRef([
  {
    id: 1,
    question: 'When building long forms (e.g., Employee Profile), how do you ensure validation, performance, and UI responsiveness?',
    sections: [
      {
        title: 'Validation',
        answer: 'I will add validation on both the frontend and the backend. That way, if any issues occur on either side, the data remains more secure.'
      },
      {
        title: 'Performance',
        answer: 'I will use debounce on user inputs to reduce unnecessary computations or API calls, and I will break the form into separate components to organize the inputs and improve performance. and add conditional rendering.'
      },
      {
        title: 'UI Responsiveness',
        answer: 'To ensure UI responsiveness, I will design and test the interface for mobile, tablet, and desktop devices, also i will test it on other browser so that the UI works smoothly and users can access it without any issues on any device.'
      }
    ]
  },
  {
    id: 2,
    question: 'Give 3 strategies to optimize a page that renders thousands of rows (e.g., employee logs).',
    strategies: [
      'First, I will use server-side data handling, such as fetching data by page ranges, to efficiently manage large datasets.',
      'Second, I will use debounce on reactive data changes to prevent unnecessary re-rendering of rows and improve performance.',
      'Third, I will use computed properties to calculate only the values that are needed, reducing unnecessary computations.'
    ]
  }
]);

</script>

<template>
  <div class="container">
    <TaskTitle title="3. UI/UX Logic"/>

    <div class="card" v-for="item in questions" :key="item.id">
      <h3 class="question">{{ item.question }}</h3>

      <!-- Multi-section answer -->
      <div v-if="item.sections" class="sections">
        <div v-for="(section, index) in item.sections" :key="index" class="section">
          <h4 class="section-title">{{ index + 1 }}. {{ section.title }}</h4>
          <p class="answer">{{ section.answer }}</p>
        </div>
      </div>

      <!-- Strategy list -->
      <div v-if="item.strategies" class="strategies">
        <div v-for="(strategy, index) in item.strategies" :key="index" class="strategy">
          <div class="strategy-number">{{ index + 1 }}</div>
          <p class="answer">{{ strategy }}</p>
        </div>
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
  margin-bottom: 20px;
  line-height: 1.4;
}

/* Sections */
.sections {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.section {
  padding-left: 16px;
  border-left: 3px solid #3b82f6;
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  color: #3b82f6;
  margin-bottom: 8px;
}

/* Strategies */
.strategies {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.strategy {
  display: flex;
  gap: 16px;
  align-items: flex-start;
}

.strategy-number {
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  background: #3b82f6;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 14px;
}

.answer {
  font-size: 16px;
  color: #4b5563;
  line-height: 1.7;
  margin: 0;
}
</style>