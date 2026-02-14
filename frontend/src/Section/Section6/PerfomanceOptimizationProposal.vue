<script setup lang="ts">
import { shallowRef } from 'vue'
import TaskTitle from '@/component/TaskTitle.vue';

const architecture = shallowRef({
  question: 'Given a page that loads 5,000 attendance logs from multiple modules, propose improvements in',
  sections: [
    {
      title: 'Rendering',
      description: 'I will split large components into smaller ones, use v-for with stable :key, and consider shallowRef for large reactive arrays to reduce unnecessary reactivity.'
    },
    {
      title: 'API Batching',
      description: 'Here, I will fetch data in smaller chunks (e.g., 500 logs per request) and combine multiple module requests when possible to reduce server load.'
    },
    {
      title: 'Caching',
      description: 'Here, I will store fetched logs in Pinia or local storage to prevent repeated API calls; use stale-while-revalidate for frequently accessed data.'
    },
    {
      title: 'Virtualization',
      description: 'I will implement virtual scrolling (e.g., vue-virtual-scroller) to render only visible rows, reducing DOM nodes from 5,000 → ~50 at a time..'
    },
    {
      title: 'Lazy-loading',
      description: 'Here, I will lazy-load non-critical components and fetch attendance logs on-demand (e.g., pagination, infinite scroll, or tab-based loading).'
    }
  ]
});

</script>

<template>
  <div class="container">
    <TaskTitle title="Task 6: Performance Optimization Proposal"/>

    <div class="card">
      <h3 class="question">{{ architecture.question }}</h3>

      <div class="sections">
        <div v-for="(section, index) in architecture.sections" :key="index" class="section">
          <div class="section-header">
            <div class="section-number">{{ index + 1 }}</div>
            <h4 class="section-title">{{ section.title }}</h4>
          </div>
          <p class="section-description">{{ section.description }}</p>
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
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e5e7eb;
}

.question {
  font-size: 20px;
  font-weight: 600;
  color: #111827;
  margin-bottom: 28px;
}

.sections {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.section {
  padding: 20px;
  background: #f9fafb;
  border-radius: 8px;
  border-left: 4px solid #3b82f6;
  transition: all 0.2s;
}

.section:hover {
  background: #f3f4f6;
  transform: translateX(4px);
}

.section-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.section-number {
  width: 32px;
  height: 32px;
  background: #3b82f6;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 16px;
  flex-shrink: 0;
}

.section-title {
  font-size: 18px;
  font-weight: 600;
  color: #111827;
  margin: 0;
}

.section-description {
  font-size: 16px;
  color: #4b5563;
  line-height: 1.7;
  margin: 0;
  padding-left: 44px;
}

@media (max-width: 640px) {
  .section-description {
    padding-left: 0;
    margin-top: 8px;
  }
}
</style>