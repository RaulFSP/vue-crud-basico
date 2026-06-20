<script lang="ts" setup>
import { ref, watch } from "vue";
import { useTasks } from "../composables/tasks";
import { Estado } from "../enums/task-estado";
import type { Task } from "../types/task";

const { setEstadoTask, deleteTask, updateTask } = useTasks();
const tituloEdit = ref("");
const concluidoEdit = ref(false);
const props = defineProps<{
  task: Task;
}>();

watch(
  () => props.task.estado,
  (newValue) => {
    if (newValue === Estado.EDIT) {
      tituloEdit.value = props.task.titulo;
      concluidoEdit.value = props.task.isConcluida;
    }
  },
);
</script>

<template>
  <li class="bg-white border-b border-gray-200 p-4">
    <!-- SHOW -->
    <div
      v-if="task.estado === Estado.SHOW"
      class="flex items-center justify-between gap-4"
    >
      <div class="flex items-center gap-3 min-w-0">
        <input
          type="checkbox"
          class="h-4 w-4 cursor-pointer flex-none"
          v-model="task.isConcluida"
        />

        <span
          class="font-medium text-gray-800 truncate"
          :class="task.isConcluida ? 'line-through text-gray-400' : ''"
        >
          {{ task.titulo }}
        </span>
      </div>

      <div class="flex gap-2 shrink-0">
        <button
          class="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-md text-sm transition"
          @click="setEstadoTask(task, Estado.EDIT)"
        >
          Editar
        </button>

        <button
          class="bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-md text-sm transition"
          @click="setEstadoTask(task, Estado.DELETE)"
        >
          Excluir
        </button>
      </div>
    </div>

    <!-- EDIT -->
    <div
      v-else-if="task.estado === Estado.EDIT"
      class="flex items-center justify-between gap-4"
    >
      <div class="flex items-center gap-3 flex-1">
        <input
          type="checkbox"
          class="h-4 w-4 cursor-pointer"
          v-model="concluidoEdit"
        />

        <input
          type="text"
          v-model="tituloEdit"
          class="flex-1 border border-gray-300 rounded-md px-3 py-1.5 text-sm outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      <div class="flex gap-2 shrink-0">
        <button
          class="bg-green-600 hover:bg-green-700 text-white px-3 py-1.5 rounded-md text-sm transition"
          @click="updateTask(task, tituloEdit, concluidoEdit)"
        >
          Salvar
        </button>

        <button
          class="bg-gray-200 hover:bg-gray-300 text-gray-700 px-3 py-1.5 rounded-md text-sm transition"
          @click="setEstadoTask(task, Estado.SHOW)"
        >
          Cancelar
        </button>
      </div>
    </div>

    <!-- DELETE -->
    <div
      v-else-if="task.estado === Estado.DELETE"
      class="flex items-center justify-between gap-4"
    >
      <div>
        <p class="font-semibold text-gray-800">
          {{ task.titulo }}
        </p>

        <p class="text-gray-500 text-sm mt-1">
          Tem certeza que deseja remover?
        </p>
      </div>

      <div class="flex gap-2 shrink-0">
        <button
          class="bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-md text-sm transition"
          @click="deleteTask(task)"
        >
          Sim, excluir
        </button>

        <button
          class="border border-gray-300 hover:bg-gray-100 text-gray-700 px-3 py-1.5 rounded-md text-sm transition"
          @click="setEstadoTask(task, Estado.SHOW)"
        >
          Cancelar
        </button>
      </div>
    </div>
  </li>
</template>

<style lang="css" scoped>
@reference "../style.css";
.concluida {
  @apply line-through text-gray-500;
}
</style>
