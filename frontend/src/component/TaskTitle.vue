<script setup lang="ts">


const props = defineProps<{
  title: string
}>();

</script>



<template>
    <h1 class="taskTitle">{{ props.title }}</h1>
</template>



<style scoped>
.taskTitle {
    font-size: 2rem;
    margin-bottom: 0.5rem;
    color: #1f2937;
}

</style>