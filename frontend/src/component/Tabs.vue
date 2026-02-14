<script setup lang="ts">
import { ref } from 'vue'

interface Tab {
  label: string
  name: string
}

const props = defineProps<{
  tabs: Tab[]
  initialTab?: number
}>()

const activeTab = ref(props.initialTab ?? 0)

function selectTab(index: number) {
  activeTab.value = index
}
</script>



<template>
  <div class="tabs-container">
    <!-- Tab headers -->
    <div class="tabs-header">
      <button
        v-for="(tab, index) in tabs"
        :key="index"
        :class="['tab-button', { active: activeTab === index }]"
        @click="selectTab(index)"
      >
        {{ tab.label }}
      </button>
    </div>

    <!-- Tab content -->
    <div class="tabs-content">
      <slot :name="tabs[activeTab]?.name" />
    </div>
  </div>
</template>



<style scoped>
.tabs-container {
  border: 1px solid #ccc;
  border-radius: 6px;
}

.tabs-header {
  display: flex;
  border-bottom: 1px solid #ccc;
  background-color: #f7f7f7;
}

.tab-button {
  padding: 10px 20px;
  cursor: pointer;
  background: none;
  border: none;
  outline: none;
  transition: background-color 0.2s;
}

.tab-button:hover {
  background-color: #e0e0e0;
}

.tab-button.active {
  border-bottom: 3px solid #3b82f6;
  font-weight: bold;
}

.tabs-content {
  padding: 15px;
}
</style>