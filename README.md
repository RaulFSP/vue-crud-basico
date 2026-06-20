# 📋 Task Manager - CRUD de Tarefas

Aplicação simples de gerenciamento de tarefas desenvolvida com **Vue 3 + Vite**, utilizando **Composition API** e **Composable** para organizar a lógica da aplicação.

O objetivo do projeto é demonstrar a criação de um CRUD completo (Create, Read, Update, Delete) com uma arquitetura simples e reutilizável.

---

## 📦 Tecnologias utilizadas

- Vue 3
- Vite
- TypeScript
- Composition API
- Composables
- TailwindCSS

---

## 📌 Funcionalidades

✅ Visualizar total de tarefas
✅ Criar novas tarefas  
✅ Listar tarefas cadastradas  
✅ Editar tarefas existentes  
✅ Remover tarefas  
✅ Marcar tarefas como concluídas  
✅ Filtrar tarefas pelo título e pela pendência

---

## 🏗️ Estrutura do projeto

src/\
├── App.vue\
├── components/\
│ ├── FilterTask.vue\
│ ├── InputTask.vue\
│ ├── ListTask.vue\
│ ├── StatusTask.vue\
│ ├── Tarefinha.vue\
│ └── TaskCard.vue\
├── composables/\
│ └── tasks.ts\
├── enums/\
│ └── task-estado.ts\
├── main.ts\
├── style.css\
├── types/\
│ └── task.ts

## ⚙️ Como executar

Clone o projeto:

```bash
git clone https://github.com/RaulFSP/vue-crud-basico
```

Entre na pasta:

```bash
cd vue-crud-basico
```

Instale as dependências:

```bash
npm install
```

Execute o projeto:

```bash
npm run dev
```

# 🎯 Objetivo

Projeto desenvolvido para praticar:

- Vue 3
- Composition API
- TypeScript
- Componentização
- Organização com Composables
