import React, { useState, useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { TaskFilters } from '../components/tasks/TaskFilters';
import { Pagination } from '../components/ui/Pagination';
import { useTaskStore } from '../store/taskStore';
import { TasksFilters } from '../services/taskService';
import { useDebounce } from '../hooks/useDebounce';
import { useTaskFilters } from '../hooks/useTaskFilters';

export const Tasks: React.FC = () => {
  const navigate = useNavigate();
  const {
    tasks,
    loading,
    error,
    fetchTasks,
    deleteTask,
    currentPage,
    totalPages,
    totalTasks,
    itemsPerPage,
    setPage
  } = useTaskStore();


  const [searchInput, setSearchInput] = useState('');

  const [statusFilter, setStatusFilter] = useState('');

  const debouncedSearch = useDebounce(searchInput, 900);

  const filters = useMemo(() => ({
    search: debouncedSearch,
    status: statusFilter
  }), [debouncedSearch, statusFilter]);

  const filteredTasks = useTaskFilters(tasks, filters);
  const handleSearchChange = (newFilters: TasksFilters) => {
    setSearchInput(newFilters.search || '');
    setStatusFilter(newFilters.status || '');
  };

  const handleClearFilters = () => {
    setSearchInput('');
    setStatusFilter('');
  };

  useEffect(() => {
    fetchTasks(filters);
  }, [currentPage, filters, fetchTasks]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'in_progress': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-blue-100 text-blue-800';
    }
  };

  const handleDelete = async (id: number, title: string) => {
    if (window.confirm(`Tem certeza que deseja excluir a tarefa "${title}"?`)) {
      await deleteTask(id);
      fetchTasks(filters);
    }
  };

  const handlePageChange = (page: number) => {
    setPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFilterChange = (newFilters: TasksFilters) => {
    setSearchInput(newFilters.search || '');
    setStatusFilter(newFilters.status || '');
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

      <TaskFilters
        filters={{ search: searchInput, status: statusFilter }}
        onFiltersChange={handleSearchChange}
      />

      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-600">
            Mostrando {filteredTasks.length} de {tasks.length} tarefas
            {filters.search && ` • Busca: "${filters.search}"`}
            {filters.status && ` • Status: ${filters.status === 'in_progress' ? 'Em Andamento' :
              filters.status === 'completed' ? 'Concluída' : 'Pendente'}`}
          </span>

          {/* Indicador de que o debounce está funcionando */}
          {searchInput !== debouncedSearch && (
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
              <span className="text-xs text-blue-600">Digitando...</span>
            </div>
          )}
        </div>

        {(filters.search || filters.status) && (
          <button
            onClick={handleClearFilters}
            className="text-sm text-primary-600 hover:text-primary-800"
          >
            Limpar filtros
          </button>
        )}
      </div>

      <Card className="p-6">
        {tasks.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-600">
              {totalTasks === 0 ? 'Nenhuma tarefa encontrada.' : 'Nenhuma tarefa corresponde aos filtros.'}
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
                  <th className="text-left py-3 px-4">Status</th>
                  <th className="text-left py-3 px-4">Criada em</th>
                  <th className="text-left py-3 px-4">Ações</th>
                </tr>
              </thead>
              <tbody>
                {tasks.map((task) => (
                  <tr key={task.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium">{task.title}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(task.status)}`}>
                        {task.status === 'completed' ? 'Concluída' :
                          task.status === 'in_progress' ? 'Em Andamento' : 'Pendente'}
                      </span>
                    </td>
                    <td className="py-3 px-4">{new Date(task.createdAt).toLocaleDateString('pt-BR')}</td>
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
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={totalTasks}
        itemsPerPage={itemsPerPage}
        onPageChange={handlePageChange}
      />
    </div>
  );
};

export default Tasks;
