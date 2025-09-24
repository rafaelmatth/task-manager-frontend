import React from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useTasks } from '../hooks/useTasks';

export const Dashboard: React.FC = () => {
  const { tasks, loading } = useTasks();

  const stats = {
    pending: tasks.filter(task => task.status === 'pending').length,
    completed: tasks.filter(task => task.status === 'completed').length,
    inProgress: tasks.filter(task => task.status === 'in_progress').length,
    total: tasks.length
  };

  const recentTasks = tasks.slice(0, 5);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-lg">Carregando...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <Link to="/tasks/create">
          <Button>Nova Tarefa</Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6 text-center">
          <div className="text-2xl font-bold text-blue-600">{stats.total}</div>
          <div className="text-gray-600">Total</div>
        </Card>

        <Card className="p-6 text-center">
          <div className="text-2xl font-bold text-yellow-600">{stats.pending}</div>
          <div className="text-gray-600">Pendentes</div>
        </Card>

        <Card className="p-6 text-center">
          <div className="text-2xl font-bold text-green-600">{stats.completed}</div>
          <div className="text-gray-600">Concluídas</div>
        </Card>

        <Card className="p-6 text-center">
          <div className="text-2xl font-bold text-orange-600">{stats.inProgress}</div>
          <div className="text-gray-600">Em Andamento</div>
        </Card>
      </div>

      <Card className="p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Tarefas Recentes</h2>
          <Link to="/tasks" className="text-primary-600 hover:text-primary-800 text-sm">
            Ver todas
          </Link>
        </div>

        <div className="space-y-3">
          {recentTasks.length === 0 ? (
            <p className="text-gray-600 text-center py-4">Nenhuma tarefa encontrada.</p>
          ) : (
            recentTasks.map((task) => (
              <div key={task.id} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                <div>
                  <Link
                    to={`/tasks/view/${task.id}`}
                    className="font-medium text-blue-600 hover:text-blue-800"
                  >
                    {task.title}
                  </Link>
                  <span className={`ml-2 px-2 py-1 rounded-full text-xs ${task.status === 'completed' ? 'bg-green-100 text-green-800' :
                      task.status === 'in_progress' ? 'bg-yellow-100 text-yellow-800' : 
                        'bg-blue-100 text-blue-800'
                    }`}>
                    {task.status === 'completed' ? 'Concluída' :
                      task.status === 'in_progress' ? 'Em Andamento' : 'Pendente'} 
                  </span>
                </div>
                <span className="text-sm text-gray-500">
                  {new Date(task.createdAt).toLocaleDateString('pt-BR')}
                </span>
              </div>
            ))
          )}
        </div>
      </Card>
    </div>
  );
};
