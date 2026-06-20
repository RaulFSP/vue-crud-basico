import { computed, ref } from "vue";
import type { Task } from "../types/task";
import { Estado } from "../enums/task-estado";

const taskList = ref<Task[]>([]);
const filtroSearch = ref("");
const filtroConcluida = ref<boolean | null>(null);

export const useTasks = () => {
  const taskListFiltrada = computed<Task[]>(() => {
    return taskList.value.filter((t) => {
      const search = filtroSearch
        ? t.titulo.toLowerCase().includes(filtroSearch.value.toLowerCase())
        : true;

      const concluido =
        filtroConcluida.value !== null
          ? t.isConcluida === filtroConcluida.value
          : true;

      return search && concluido;
    });
  });

  const limparFiltros = (): void => {
    filtroSearch.value = "";
    filtroConcluida.value = null;
  };

  const getTask = (id: string): Task | undefined => {
    return taskList.value.find((t) => t.id === id);
  };

  const deleteTask = (task: Task): void => {
    taskList.value = taskList.value.filter((t) => t !== task);
  };

  const updateTask = (
    task: Task,
    novoTitulo: string,
    concluido: boolean,
  ): void => {
    if (!novoTitulo) return;

    const index = taskList.value.findIndex((t) => t.id === task.id);

    if (index !== -1) {
      taskList.value[index] = {
        ...taskList.value[index],
        titulo: novoTitulo,
        estado: Estado.SHOW,
        isConcluida: concluido,
      };
    }
  };
  const setEstadoTask = (task: Task, estado: Estado): void => {
    task.estado = estado;
  };
  const setConcluidoTask = (task: Task, concluido: boolean): void => {
    task.isConcluida = concluido;
  };
  const createTask = (title: string): void => {
    if (!title) return;
    const novaTask: Task = {
      id: crypto.randomUUID(),
      titulo: title,
      estado: Estado.SHOW,
      isConcluida: false,
    };
    taskList.value.push(novaTask);
  };
  const getQtdByConcluido = (concluido: boolean | null): number => {
    if (concluido == null) {
      return taskList.value.length;
    }
    return taskList.value.filter((t) => t.isConcluida === concluido).length;
  };
  return {
    taskList,
    taskListFiltrada,
    filtroConcluida,
    filtroSearch,
    getQtdByConcluido,
    limparFiltros,
    getTask,
    deleteTask,
    updateTask,
    createTask,
    setEstadoTask,
    setConcluidoTask,
  };
};
