import { useEffect, useState } from 'react';
import { useTaskStore } from '../store/taskStore';

export const useTasks = () => {
  const [isHydrated, setIsHydrated] = useState(false);
  const { tasks, loading, error, fetchTasks } = useTaskStore();

  useEffect(() => {
    const hydrate = async () => {
      await fetchTasks();
      setIsHydrated(true);
    };
    
    if (!isHydrated) {
      hydrate();
    }
  }, [isHydrated, fetchTasks]);

  return {
    tasks,
    loading: loading || !isHydrated,
    error,
    refetch: fetchTasks
  };
};
