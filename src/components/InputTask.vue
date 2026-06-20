<script lang="ts" setup>
import { ref } from "vue";
import { useTasks } from "../composables/tasks";

const model = ref("");
const { createTask } = useTasks();
const criarNovaTask = () => {
  if (!model.value) {
    return;
  }
  createTask(model.value);

  model.value = "";
};
</script>

<template>
  <div class="flex mb-3">
    <input
      type="text"
      placeholder="Adicionar uma nova tarefa..."
      class="flex-1 border rounded-l-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
      v-model="model"
      @keyup.enter="criarNovaTask"
    />
    <button
      class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-r-md"
      @click="criarNovaTask"
    >
      Adicionar
    </button>
  </div>
</template>

<style lang="css" scoped></style>
