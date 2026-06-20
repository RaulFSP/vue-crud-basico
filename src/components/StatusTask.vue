<script lang="ts" setup>
import { useTasks } from "../composables/tasks";

const { getQtdByConcluido } = useTasks();
</script>

<template>
  <div class="bg-white rounded-lg shadow border mb-3">
    <div class="p-6">
      <div class="grid grid-cols-3 text-center">
        <div>
          <div class="font-bold text-3xl">{{ getQtdByConcluido(null) }}</div>
          <div class="text-gray-500 text-sm">Total</div>
        </div>
        <div>
          <div class="font-bold text-3xl text-green-600">
            {{ getQtdByConcluido(true) }}
          </div>
          <div class="text-gray-500 text-sm">Concluídas</div>
        </div>
        <div>
          <div class="font-bold text-3xl text-yellow-500">
            {{ getQtdByConcluido(false) }}
          </div>
          <div class="text-gray-500 text-sm">Pendentes</div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="postcss" scoped></style>
