import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { taskService, Task, CreateTaskData, UpdateTaskData, TasksFilters, TasksStats } from '../services/taskService';
import toast from 'react-hot-toast';

interface TaskStore {
  tasks: Task[];
  totalTasks: number;
  currentTask: Task | null;
  stats: TasksStats | null;
  loading: boolean;
  error: string | null;

  // Actions
  setTasks: (tasks: Task[]) => void;
  setCurrentTask: (task: Task | null) => void;
  setStats: (stats: TasksStats) => void;

  // API Actions
  fetchTasks: (filters?: TasksFilters) => Promise<void>;
  fetchTaskById: (id: number) => Promise<void>;
  fetchTasksStats: () => Promise<void>;
  createTask: (taskData: CreateTaskData) => Promise<void>;
  updateTask: (id: number, taskData: UpdateTaskData) => Promise<void>;
  deleteTask: (id: number) => Promise<void>;

  // Utility
  getTaskById: (id: number) => Task | undefined;
  clearError: () => void;
}

export const useTaskStore = create<TaskStore>()(
  persist(
    (set, get) => ({
      tasks: [],
      totalTasks: 0,
      currentTask: null,
      stats: null,
      loading: false,
      error: null,

      // Synchronous actions
      setTasks: (tasks) => set({ tasks }),
      setCurrentTask: (task) => set({ currentTask: task }),
      setStats: (stats) => set({ stats }),

      getTaskById: (id) => {
        return get().tasks.find(task => task.id === id);
      },

      clearError: () => set({ error: null }),

      // API Actions
      fetchTasks: async (filters) => {
        set({ loading: true, error: null });
        try {
          const response = await taskService.getTasks(filters);
          set({ tasks: response.tasks, loading: false, totalTasks: response.total });
        } catch (error: any) {
          const errorMessage = error.response?.data?.message || 'Erro ao carregar tarefas';
          set({ error: errorMessage, loading: false });
          toast.error(errorMessage);
        }
      },

      fetchTaskById: async (id: number) => {
        set({ loading: true, error: null });
        try {
          const task = await taskService.getTaskById(id);
          set({ currentTask: task, loading: false });
        } catch (error: any) {
          const errorMessage = error.response?.data?.message || 'Erro ao carregar tarefa';
          set({ error: errorMessage, loading: false });
          toast.error(errorMessage);
        }
      },

      fetchTasksStats: async () => {
        set({ loading: true, error: null });
        try {
          const stats = await taskService.getTasksStats();
          set({ stats, loading: false });
        } catch (error: any) {
          const errorMessage = error.response?.data?.message || 'Erro ao carregar estatísticas';
          set({ error: errorMessage, loading: false });
        }
      },

      createTask: async (taskData: CreateTaskData) => {
        set({ loading: true, error: null });
        try {
          const newTask = await taskService.createTask(taskData);
          set(state => ({
            tasks: [...state.tasks, newTask],
            loading: false
          }));
          toast.success('Tarefa criada com sucesso!');
        } catch (error: any) {
          const errorMessage = error.response?.data?.message || 'Erro ao criar tarefa';
          set({ error: errorMessage, loading: false });
          toast.error(errorMessage);
          throw error;
        }
      },

      updateTask: async (id: number, taskData: UpdateTaskData) => {
        set({ loading: true, error: null });
        try {
          const updatedTask = await taskService.updateTask(id, taskData);
          set(state => ({
            tasks: state.tasks.map(task =>
              task.id === id ? updatedTask : task
            ),
            currentTask: state.currentTask?.id === id ? updatedTask : state.currentTask,
            loading: false
          }));
          toast.success('Tarefa atualizada com sucesso!');
        } catch (error: any) {
          const errorMessage = error.response?.data?.message || 'Erro ao atualizar tarefa';
          set({ error: errorMessage, loading: false });
          toast.error(errorMessage);
          throw error;
        }
      },

      deleteTask: async (id: number) => {
        set({ loading: true, error: null });
        try {
          await taskService.deleteTask(id);
          set(state => ({
            tasks: state.tasks.filter(task => task.id !== id),
            currentTask: state.currentTask?.id === id ? null : state.currentTask,
            loading: false
          }));
          toast.success('Tarefa excluída com sucesso!');
        } catch (error: any) {
          const errorMessage = error.response?.data?.message || 'Erro ao excluir tarefa';
          set({ error: errorMessage, loading: false });
          toast.error(errorMessage);
          throw error;
        }
      },
    }),
    {
      name: 'task-storage',
      partialize: (state) => ({
        tasks: state.tasks,
        stats: state.stats
      }),
    }
  )
);
