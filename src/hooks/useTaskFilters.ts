import { useMemo } from 'react';
import { Task } from '../store/types';
import { TasksFilters } from '../services/taskService';


export const useTaskFilters = (tasks: Task[], filters: TasksFilters) => {
  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      const matchesSearch = !filters.search ||
        task.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        (task.description && task.description.toLowerCase().includes(filters.search.toLowerCase()));

      const matchesStatus = !filters.status || task.status === filters.status;
      return matchesSearch && matchesStatus;
    });
  }, [tasks, filters]);

  return filteredTasks;
};
