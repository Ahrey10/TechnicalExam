<script setup lang="ts">
import { ref } from 'vue'
import TaskTitle from '@/component/TaskTitle.vue';

const architecture = ref([
  {
    title: 'Pages',
    description: 'Here, I will create pages for viewing, creating, and editing work schedules. Each page handles the layout and orchestrates module components.',
    examples: [
      'ScheduleList.vue = Displays a list of work schedules with filters and search.',
      'ScheduleCreate.vue = Form for creating or editing a work schedule.',
      'ScheduleDetails.vue = View detailed information for a selected schedule.'
    ]
  },
  {
    title: 'Components',
    description: 'Here, I will build module-specific components like WorkScheduleTable, ScheduleForm, and EmployeeSelector. Keep them reusable within the module.',
    examples: [
      'ScheduleTable.vue = Table to display schedules (used in ScheduleList).',
      'ScheduleRow.vue = Single row in the table.',
      'ScheduleFormFields.vue = Reusable input fields for the form.',
      'ModalConfirm.vue = Reusable confirmation modal for actions like delete.',
      'Pagination.vue = Reusable pagination component.'
    ]
  },
  {
    title: 'State Management',
    description: ' Here, I will use Pinia to manage global state such as selected employees, current schedules, and user permissions. Temporary UI states like form inputs or modal visibility can stay in local component state.',
    subsections: [
      {
        subtitle: 'Create useScheduleStore to manage:',
        items: [
          'schedules = list of schedules',
          'selectedSchedule = current schedule for edit/view',
          'loading = API loading state',
          'error = API errors'
        ]
      },
      {
        subtitle: 'Actions:',
        items: [
          'getSchedules(search, page)',
          'createSchedule(data)',
          'updateSchedule(data)',
          'deleteSchedule(id)'
        ]
      }
    ]
  },
  {
    title: 'API Structure',
    description: 'I will create a workSchedule.api.ts service to handle all API calls (fetch schedules, assign schedules, update, delete). This centralizes logic and makes error handling easier.',
    subsections: [
      {
        subtitle: 'Centralized service file: services/scheduleService.ts',
        items: []
      },
      {
        subtitle: 'Endpoints:',
        items: [
          'GET /api/schedules = list schedules with pagination/search',
          'POST /api/schedules = create schedule',
          'PUT /api/schedules/:id = update schedule',
          'DELETE /api/schedules/:id = delete schedule'
        ]
      }
    ]
  },
  {
    title: 'Error Handling',
    description: 'Here, I will display user-friendly messages using shared notification or toast components for errors like validation failures or server issues.',
    examples: [
      'Global error handling in the store for API calls.',
      'Show user-friendly messages in UI via toast notifications or alerts.',
      'Validation errors handled in forms with proper inline messages.'
    ]
  },
  {
    title: 'Reusability of UI Elements',
    description: 'Here, I will use shared components (buttons, modals, date pickers) and composables (e.g., usePagination(), useDebounce()) so other modules can reuse them consistently.',
    subsections: [
      {
        subtitle: 'Create reusable components for:',
        items: [
          'Tables, modals, buttons, inputs, pagination'
        ]
      },
      {
        subtitle: 'Additional notes:',
        items: [
          'Forms can share ScheduleFormFields.vue between create and edit pages.',
          'Use composables for reusable logic (e.g., fetching schedules, debounce search).'
        ]
      }
    ]
  }
]);
</script>

<template>
  <div class="container">
    <TaskTitle title="Task 5: Design a FE Module"/>
    <div class="architecture-grid">
      <div 
        v-for="(section, index) in architecture" 
        :key="index" 
        class="section-card"
      >
        <div class="section-header">
          <div class="section-number">{{ index + 1 }}</div>
          <h3 class="section-title">{{ section.title }}</h3>
        </div>

        <p class="section-description">{{ section.description }}</p>

        <div v-if="section.examples" class="examples">
          <h4 class="example-title">Examples:</h4>
          <ul class="example-list">
            <li v-for="(example, i) in section.examples" :key="i">
              {{ example }}
            </li>
          </ul>
        </div>

        <div v-if="section.subsections" class="subsections">
          <div 
            v-for="(sub, i) in section.subsections" 
            :key="i" 
            class="subsection"
          >
            <h4 class="subsection-title">{{ sub.subtitle }}</h4>
            <ul v-if="sub.items.length" class="subsection-list">
              <li v-for="(item, j) in sub.items" :key="j">
                {{ item }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.container {
  padding: 2rem;
}

.subtitle {
  text-align: center;
  font-size: 18px;
  color: #6b7280;
  margin-bottom: 40px;
}

.architecture-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(500px, 1fr));
  gap: 24px;
}

.section-card {
  background: white;
  border-radius: 12px;
  padding: 28px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e5e7eb;
  transition: all 0.2s;
}

.section-card:hover {
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.12);
  transform: translateY(-4px);
}

.section-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.section-number {
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #3b82f6, #2563eb);
  color: white;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 18px;
  flex-shrink: 0;
}

.section-title {
  font-size: 22px;
  font-weight: 600;
  color: #111827;
  margin: 0;
}

.section-description {
  font-size: 15px;
  color: #4b5563;
  line-height: 1.6;
  margin-bottom: 20px;
}

.examples {
  margin-top: 20px;
}

.example-title {
  font-size: 16px;
  font-weight: 600;
  color: #374151;
  margin-bottom: 12px;
}

.example-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.example-list li {
  padding: 10px 16px;
  background: #f9fafb;
  border-left: 3px solid #3b82f6;
  margin-bottom: 8px;
  border-radius: 4px;
  font-size: 14px;
  color: #374151;
  font-family: 'Courier New', monospace;
}

.subsections {
  margin-top: 20px;
}

.subsection {
  margin-bottom: 20px;
}

.subsection:last-child {
  margin-bottom: 0;
}

.subsection-title {
  font-size: 15px;
  font-weight: 600;
  color: #374151;
  margin-bottom: 10px;
}

.subsection-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.subsection-list li {
  padding: 8px 12px;
  background: #eff6ff;
  border-left: 2px solid #60a5fa;
  margin-bottom: 6px;
  border-radius: 4px;
  font-size: 14px;
  color: #1e40af;
  font-family: 'Courier New', monospace;
}

@media (max-width: 768px) {
  .architecture-grid {
    grid-template-columns: 1fr;
  }

  h1 {
    font-size: 28px;
  }

  .subtitle {
    font-size: 16px;
  }

  .section-card {
    padding: 20px;
  }
}
</style>