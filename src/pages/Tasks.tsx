import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useTasks } from '../hooks/useTasks';
import { useTaskStore } from '../store/taskStore';
import { TaskFilters } from '../components/tasks/TaskFilters';
import { useTaskFilters } from '../hooks/useTaskFilters';

export const Tasks: React.FC = () => {
  const { tasks, loading, error } = useTasks();
  const { removeTask } = useTaskStore();

  const [filters, setFilters] = useState({
    search: '',
    status: '',
    priority: ''
  });

  const filteredTasks = useTaskFilters(tasks, filters);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'in-progress': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-blue-100 text-blue-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-600';
      case 'medium': return 'text-yellow-600';
      default: return 'text-green-600';
    }
  };

  const handleDelete = async (id: number, title: string) => {
    if (window.confirm(`Tem certeza que deseja excluir a tarefa "${title}"?`)) {
      await removeTask(id);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-lg">Carregando tarefas...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-red-600 text-lg">{error}</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Minhas Tarefas</h1>
        <Link to="/tasks/create">
          <Button>Nova Tarefa</Button>
        </Link>
      </div>

      {/* Filtros */}
      <TaskFilters filters={filters} onFiltersChange={setFilters} />

      {/* Estatísticas dos filtros */}
      <div className="flex justify-between items-center">
        <span className="text-sm text-gray-600">
          Mostrando {filteredTasks.length} de {tasks.length} tarefas
          {filters.search && ` • Busca: "${filters.search}"`}
          {filters.status && ` • Status: ${filters.status}`}
          {filters.priority && ` • Prioridade: ${filters.priority}`}
        </span>

        {(filters.search || filters.status || filters.priority) && (
          <button
            onClick={() => setFilters({ search: '', status: '', priority: '' })}
            className="text-sm text-primary-600 hover:text-primary-800"
          >
            Limpar filtros
          </button>
        )}
      </div>

      {/* Lista de tarefas (usar filteredTasks em vez de tasks) */}
      <Card className="p-6">
        {filteredTasks.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-600">
              {tasks.length === 0 ? 'Nenhuma tarefa encontrada.' : 'Nenhuma tarefa corresponde aos filtros.'}
            </p>
            <Link to="/tasks/create">
              <Button className="mt-4">Criar Primeira Tarefa</Button>
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4">Título</th>
                  <th className="text-left py-3 px-4">Prioridade</th>
                  <th className="text-left py-3 px-4">Status</th>
                  <th className="text-left py-3 px-4">Prazo</th>
                  <th className="text-left py-3 px-4">Ações</th>
                </tr>
              </thead>
              <tbody>
                {filteredTasks.map((task) => (
                  <tr key={task.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium">{task.title}</td>
                    <td className="py-3 px-4">
                      <span className={`font-medium ${getPriorityColor(task.priority)}`}>
                        {task.priority === 'high' ? 'Alta' :
                          task.priority === 'medium' ? 'Média' : 'Baixa'}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(task.status)}`}>
                        {task.status === 'completed' ? 'Concluída' :
                          task.status === 'in-progress' ? 'Em Andamento' : 'Pendente'}
                      </span>
                    </td>
                    <td className="py-3 px-4">{new Date(task.dueDate).toLocaleDateString('pt-BR')}</td>
                    <td className="py-3 px-4 space-x-2">
                      <Link to={`/tasks/view/${task.id}`} className="text-blue-600 hover:text-blue-800 text-sm">
                        Visualizar
                      </Link>
                      <Link to={`/tasks/edit/${task.id}`} className="text-green-600 hover:text-green-800 text-sm">
                        Editar
                      </Link>
                      <button
                        onClick={() => handleDelete(task.id, task.title)}
                        className="text-red-600 hover:text-red-800 text-sm"
                      >
                        Excluir
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <div className="text-sm text-gray-600">
        Total de {filteredTasks.length} tarefa{filteredTasks.length !== 1 ? 's' : ''} filtrada{filteredTasks.length !== 1 ? 's' : ''}
        {tasks.length !== filteredTasks.length && ` de ${tasks.length} no total`}
      </div>
    </div>
  );
};

export default Tasks;
