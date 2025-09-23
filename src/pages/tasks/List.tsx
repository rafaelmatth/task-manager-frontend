import React from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';

export const Tasks: React.FC = () => {
  const tasks = [
    { id: 1, title: 'Reunião com cliente', status: 'pending', dueDate: '2024-01-15' },
    { id: 2, title: 'Relatório mensal', status: 'completed', dueDate: '2024-01-10' },
    { id: 3, title: 'Desenvolver feature X', status: 'in-progress', dueDate: '2024-01-20' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'in-progress': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-blue-100 text-blue-800';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Minhas Tarefas</h1>
        <Link to="/tasks/create">
          <Button>Nova Tarefa</Button>
        </Link>
      </div>

      <Card className="p-6">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4">Título</th>
                <th className="text-left py-3 px-4">Status</th>
                <th className="text-left py-3 px-4">Prazo</th>
                <th className="text-left py-3 px-4">Ações</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((task) => (
                <tr key={task.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4">{task.title}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(task.status)}`}>
                      {task.status === 'completed' ? 'Concluída' : 
                       task.status === 'in-progress' ? 'Em Andamento' : 'Pendente'}
                    </span>
                  </td>
                  <td className="py-3 px-4">{task.dueDate}</td>
                  <td className="py-3 px-4 space-x-2">
                    <Link to={`/tasks/edit/${task.id}`} className="text-blue-600 hover:text-blue-800 text-sm">
                      Editar
                    </Link>
                    <button className="text-red-600 hover:text-red-800 text-sm">
                      Excluir
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default Tasks;
