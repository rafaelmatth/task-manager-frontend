import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import toast from 'react-hot-toast';
import { Task, TaskFormData } from './types';

interface TaskStore {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  
  // Actions
  setTasks: (tasks: Task[]) => void;
  addTask: (taskData: TaskFormData) => void;
  updateTask: (id: number, taskData: TaskFormData) => void;
  deleteTask: (id: number) => void;
  getTaskById: (id: number) => Task | undefined;
  
  // Simulated API calls
  fetchTasks: () => Promise<void>;
  createTask: (taskData: TaskFormData) => Promise<void>;
  editTask: (id: number, taskData: TaskFormData) => Promise<void>;
  removeTask: (id: number) => Promise<void>;
}

// Mock data inicial
const initialTasks: Task[] = [
  {
    id: 1,
    title: 'Reunião com cliente',
    description: 'Reunião para alinhamento do projeto X',
    dueDate: '2024-01-15',
    priority: 'high',
    status: 'pending',
    createdAt: '2024-01-10T10:00:00Z',
    updatedAt: '2024-01-10T10:00:00Z'
  },
  {
    id: 2,
    title: 'Relatório mensal',
    description: 'Preparar relatório de atividades do mês',
    dueDate: '2024-01-10',
    priority: 'medium',
    status: 'completed',
    createdAt: '2024-01-05T09:00:00Z',
    updatedAt: '2024-01-09T15:30:00Z'
  },
  {
    id: 3,
    title: 'Desenvolver feature X',
    description: 'Implementar nova funcionalidade do sistema',
    dueDate: '2024-01-20',
    priority: 'high',
    status: 'in-progress',
    createdAt: '2024-01-08T14:00:00Z',
    updatedAt: '2024-01-10T11:20:00Z'
  }
];

export const useTaskStore = create<TaskStore>()(
  persist(
    (set, get) => ({
      tasks: initialTasks,
      loading: false,
      error: null,

      // Synchronous actions
      setTasks: (tasks) => set({ tasks }),
      
      addTask: (taskData) => {
        const newTask: Task = {
          id: Math.max(0, ...get().tasks.map(t => t.id)) + 1,
          ...taskData,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };
        set(state => ({ tasks: [...state.tasks, newTask] }));
      },

      updateTask: (id, taskData) => {
        set(state => ({
          tasks: state.tasks.map(task =>
            task.id === id
              ? { ...task, ...taskData, updatedAt: new Date().toISOString() }
              : task
          )
        }));
      },

      deleteTask: (id) => {
        set(state => ({ tasks: state.tasks.filter(task => task.id !== id) }));
      },

      getTaskById: (id) => {
        return get().tasks.find(task => task.id === id);
      },

      // Async actions atualizadas com toasts
      fetchTasks: async () => {
        set({ loading: true, error: null });
        try {
          await new Promise(resolve => setTimeout(resolve, 500));
          set({ loading: false });
        } catch (error) {
          set({ error: 'Erro ao carregar tarefas', loading: false });
          toast.error('Erro ao carregar tarefas');
        }
      },

      createTask: async (taskData) => {
        set({ loading: true, error: null });
        try {
          await new Promise(resolve => setTimeout(resolve, 300));
          get().addTask(taskData);
          set({ loading: false });
          toast.success('Tarefa criada com sucesso!');
        } catch (error) {
          set({ error: 'Erro ao criar tarefa', loading: false });
          toast.error('Erro ao criar tarefa');
        }
      },

      editTask: async (id, taskData) => {
        set({ loading: true, error: null });
        try {
          await new Promise(resolve => setTimeout(resolve, 300));
          get().updateTask(id, taskData);
          set({ loading: false });
          toast.success('Tarefa atualizada com sucesso!');
        } catch (error) {
          set({ error: 'Erro ao atualizar tarefa', loading: false });
          toast.error('Erro ao atualizar tarefa');
        }
      },

      removeTask: async (id) => {
        set({ loading: true, error: null });
        try {
          await new Promise(resolve => setTimeout(resolve, 300));
          get().deleteTask(id);
          set({ loading: false });
          toast.success('Tarefa excluída com sucesso!');
        } catch (error) {
          set({ error: 'Erro ao excluir tarefa', loading: false });
          toast.error('Erro ao excluir tarefa');
        }
      }
    }),
    {
      name: 'task-storage', // Nome para o localStorage
      skipHydration: false, // Mudar para false para habilitar a hidratação
    }
  )
);
