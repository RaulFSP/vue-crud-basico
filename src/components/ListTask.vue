<script lang="ts" setup>
import TaskCard from "./TaskCard.vue";
import { useTasks } from "../composables/tasks.ts";

const { taskListFiltrada } = useTasks();
</script>

<template>
  <div v-if="taskListFiltrada.length === 0" class="text-center">
    <h2>Lista Vazia</h2>
  </div>

  <ul v-else class="border rounded-lg overflow-hidden divide-y">
    <TaskCard v-for="t in taskListFiltrada" :key="t.id" :task="t" />
  </ul>
</template>

<style lang="css" scoped></style>
