<script lang="ts" setup>
import { useTasks } from "../composables/tasks";

const { limparFiltros, filtroConcluida, filtroSearch } = useTasks();
</script>

<template>
  <div class="flex gap-2 mb-3">
    <input
      type="text"
      placeholder="Buscar tarefa..."
      class="flex-1 border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      v-model="filtroSearch"
    />

    <select
      class="flex-1 border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      v-model="filtroConcluida"
    >
      <option :value="null">Todas</option>
      <option :value="false">Pendentes</option>
      <option :value="true">Concluídas</option>
    </select>

    <button
      class="shrink-0 border border-gray-300 text-gray-700 hover:bg-gray-100 px-3 py-2 rounded-md text-sm"
      @click="
        () => {
          filtroConcluida = null;
          filtroSearch = '';
          limparFiltros;
        }
      "
    >
      Limpar filtros
    </button>
  </div>
</template>

<style lang="postcss" scoped></style>
