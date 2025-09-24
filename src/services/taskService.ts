import { api } from './api';

export interface Task {
  id: number;
  title: string;
  description?: string;
  status: 'pending' | 'in_progress' | 'completed';
  createdAt: string;
  updatedAt: string;
  userId: number;
}

export interface CreateTaskData {
  title: string;
  description?: string;
  status?: 'pending' | 'in_progress' | 'completed';
}

export interface UpdateTaskData {
  title?: string;
  description?: string;
  status?: 'pending' | 'in_progress' | 'completed';
}

export interface TasksResponse {
  tasks: Task[];
  total: number;
}

export interface TasksFilters {
  status?: 'pending' | 'in_progress' | 'completed' | string;
  search?: string;
  page?: number;
  limit?: number;
}

export interface TasksStats {
  pending: number;
  in_progress: number;
  completed: number;
}

export const taskService = {
  async createTask(taskData: CreateTaskData): Promise<Task> {
    const response = await api.post<Task>('/tasks', taskData);
    return response.data;
  },

  async getTasks(filters?: TasksFilters): Promise<TasksResponse> {
    const params = new URLSearchParams();

    if (filters?.status) params.append('status', filters.status);
    if (filters?.search) params.append('search', filters.search);
    if (filters?.page) params.append('page', filters.page.toString());
    if (filters?.limit) params.append('limit', filters.limit.toString());

    const response = await api.get<TasksResponse>(`/tasks?${params.toString()}`);
    return response.data;
  },

  async getTaskById(id: number): Promise<Task> {
    const response = await api.get<Task>(`/tasks/${id}`);
    return response.data;
  },

  async updateTask(id: number, taskData: UpdateTaskData): Promise<Task> {
    const response = await api.put<Task>(`/tasks/${id}`, taskData);
    return response.data;
  },

  async deleteTask(id: number): Promise<void> {
    await api.delete(`/tasks/${id}`);
  },

  async getTasksStats(): Promise<TasksStats> {
    const response = await api.get<TasksStats>('/tasks/stats');
    return response.data;
  }
};
