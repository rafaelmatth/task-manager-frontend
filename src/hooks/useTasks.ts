import { useEffect, useState } from 'react';
import { useTaskStore } from '../store/taskStore';

export const useTasks = () => {
  const [isHydrated, setIsHydrated] = useState(false);
  const { tasks, totalTasks, stats, loading, error, fetchTasks, fetchTasksStats } = useTaskStore();

  useEffect(() => {
    const hydrate = async () => {
      await fetchTasks();
      await fetchTasksStats();
      setIsHydrated(true);
    };
    
    if (!isHydrated) {
      hydrate();
    }
  }, [isHydrated, fetchTasks, fetchTasksStats]);

  return {
    tasks,
    totalTasks,
    stats,
    loading: loading || !isHydrated,
    error,
    refetch: fetchTasks, fetchTasksStats
  };
};
