import type { Estado } from "../enums/task-estado";

export interface Task {
  id: string;
  titulo: string;
  estado: Estado;
  isConcluida: boolean;
}
