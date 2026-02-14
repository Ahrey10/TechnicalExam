<script setup lang="ts">
  import Tabs from './component/Tabs.vue';
  import APIintegrationAndStateManagement from '@/Section/Section2/APIintegrationAndStateManagement.vue';
  import ComponentImplementation from '@/Section/Section2/ComponentImplementation.vue';
  import PermissionBasedUIRendering from './Section/Section3/PermissionBasedUIRendering.vue';
  import ArchitectureAndBestPractices from '@/Section/Section1/ArchitectureAndBestPractices.vue';
  import APIAndSecurity from '@/Section/Section1/APIAndSecurity.vue';
  import UIUXLogic from '@/Section/Section1/UIUXLogic.vue';
  import FixThisBug from '@/Section/Section4/FixThisBug.vue';
  import DesignAFEModule from '@/Section/Section5/DesignAFEModule.vue';
  import PerfomanceOptimizationProposal from '@/Section/Section6/PerfomanceOptimizationProposal.vue';


</script>

<template>
  <Tabs :tabs="[
    { label: 'Section 1', name: 'section_1' },
    { label: 'Section 2', name: 'section_2' },
    { label: 'Section 3', name: 'section_3' },
    { label: 'Section 4', name: 'section_4' },
    { label: 'Section 5', name: 'section_5' },
    { label: 'Section 6', name: 'section_6' },
  ]">
    <template #section_1>
      <ArchitectureAndBestPractices />
      <APIAndSecurity/>
      <UIUXLogic/>
    </template>
    <template #section_2>
      <APIintegrationAndStateManagement />
      <ComponentImplementation />
    </template>
    <template #section_3>
      <PermissionBasedUIRendering />
    </template>
    <template #section_4>
      <FixThisBug/>
    </template>
    <template #section_5>
      <DesignAFEModule/>
    </template>
    <template #section_6>
      <PerfomanceOptimizationProposal/>
    </template>
  </Tabs>
</template>

<style>
  *{
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body{
    font-family: Arial, Helvetica, sans-serif !important;
  }
</style>
