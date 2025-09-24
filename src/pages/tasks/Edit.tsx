import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { useTaskStore } from '../../store/taskStore';
import { TaskFormData } from '../../store/types';

export const TasksEdit: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { getTaskById, editTask, removeTask, loading } = useTaskStore();
  
  const [formData, setFormData] = useState<TaskFormData>({
    title: '',
    description: '',
    dueDate: '',
    priority: 'medium',
    status: 'pending'
  });

  useEffect(() => {
    if (id) {
      const taskId = parseInt(id);
      const task = getTaskById(taskId);
      if (task) {
        setFormData({
          title: task.title,
          description: task.description,
          dueDate: task.dueDate,
          priority: task.priority,
          status: task.status
        });
      }
    }
  }, [id, getTaskById]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title.trim()) {
      alert('Por favor, insira um título para a tarefa.');
      return;
    }

    if (!id) {
      alert('ID da tarefa não encontrado.');
      return;
    }

    try {
      await editTask(parseInt(id), formData);
      navigate('/tasks');
    } catch (error) {
      alert('Erro ao atualizar tarefa. Tente novamente.');
    }
  };

  const handleCancel = () => {
    navigate('/tasks');
  };

  const handleDelete = async () => {
    if (!id) return;

    const taskId = parseInt(id);
    const task = getTaskById(taskId);

    if (task && window.confirm(`Tem certeza que deseja excluir a tarefa "${task.title}"?`)) {
      try {
        await removeTask(taskId);
        navigate('/tasks');
      } catch (error) {
        alert('Erro ao excluir tarefa. Tente novamente.');
      }
    }
  };

  if (!id) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-red-600">Tarefa não encontrada</div>
      </div>
    );
  }

  const task = getTaskById(parseInt(id));
  if (!task) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-red-600">Tarefa não encontrada</div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Editar Tarefa</h1>
        <Button variant="secondary" onClick={handleCancel} disabled={loading}>
          Voltar
        </Button>
      </div>

      <Card className="p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            label="Título da Tarefa *"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="Digite o título da tarefa"
            required
            disabled={loading}
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Descrição
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Descreva a tarefa em detalhes"
              rows={4}
              disabled={loading}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Data de Vencimento"
              type="date"
              value={formData.dueDate}
              onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
              disabled={loading}
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Prioridade
              </label>
              <select
                value={formData.priority}
                onChange={(e) => setFormData({ ...formData, priority: e.target.value as 'low' | 'medium' | 'high' })}
                disabled={loading}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
              >
                <option value="low">Baixa</option>
                <option value="medium">Média</option>
                <option value="high">Alta</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Status
            </label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value as 'pending' | 'in-progress' | 'completed' })}
              disabled={loading}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
            >
              <option value="pending">Pendente</option>
              <option value="in-progress">Em Andamento</option>
              <option value="completed">Concluída</option>
            </select>
          </div>

          <div className="flex justify-between items-center pt-4 border-t border-gray-200">
            <Button type="button" variant="danger" onClick={handleDelete} disabled={loading}>
              {loading ? 'Excluindo...' : 'Excluir Tarefa'}
            </Button>
            
            <div className="flex space-x-3">
              <Button type="button" variant="secondary" onClick={handleCancel} disabled={loading}>
                Cancelar
              </Button>
              <Button type="submit" disabled={loading}>
                {loading ? 'Salvando...' : 'Salvar Alterações'}
              </Button>
            </div>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default TasksEdit;
