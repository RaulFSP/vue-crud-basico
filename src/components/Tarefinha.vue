<script lang="ts" setup>
import FilterTask from "./FilterTask.vue";
import InputTask from "./InputTask.vue";
import ListTask from "./ListTask.vue";
import StatusTask from "./StatusTask.vue";
</script>

<template>
  <div class="max-w-4xl mx-auto">
    <h1 class="text-center text-3xl font-bold my-4">Tarefas</h1>

    <!-- Stats -->
    <StatusTask />

    <!-- Add new task -->
    <InputTask />

    <!-- Filters -->
    <FilterTask />

    <!-- Tasks -->
    <ListTask />
  </div>
</template>

<style lang="css" scoped></style>
