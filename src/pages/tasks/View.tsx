import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { useTaskStore } from '../../store/taskStore';

export const TaskView: React.FC = () => {
	const { id } = useParams<{ id: string }>();
	const navigate = useNavigate();
	const { getTaskById } = useTaskStore();
	const { removeTask } = useTaskStore();

	if (!id) {
		return (
			<div className="flex justify-center items-center h-64">
				<div className="text-red-600">ID da tarefa não encontrado</div>
			</div>
		);
	}

	const task = getTaskById(parseInt(id));

	if (!task) {
		return (
			<div className="flex justify-center items-center h-64">
				<div className="text-center">
					<div className="text-red-600 text-lg mb-4">Tarefa não encontrada</div>
					<Link to="/tasks">
						<Button>Voltar para a lista</Button>
					</Link>
				</div>
			</div>
		);
	}

	const getStatusColor = (status: string) => {
		switch (status) {
			case 'completed': return 'bg-green-100 text-green-800 border-green-200';
			case 'in-progress': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
			default: return 'bg-blue-100 text-blue-800 border-blue-200';
		}
	};

	const getPriorityColor = (priority: string) => {
		switch (priority) {
			case 'high': return 'bg-red-100 text-red-800 border-red-200';
			case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
			default: return 'bg-green-100 text-green-800 border-green-200';
		}
	};

	const getStatusText = (status: string) => {
		switch (status) {
			case 'completed': return 'Concluída';
			case 'in-progress': return 'Em Andamento';
			default: return 'Pendente';
		}
	};

	const getPriorityText = (priority: string) => {
		switch (priority) {
			case 'high': return 'Alta';
			case 'medium': return 'Média';
			default: return 'Baixa';
		}
	};

	return (
		<div className="max-w-4xl mx-auto space-y-6">
			<div className="flex items-center justify-between">
				<div>
					<h1 className="text-3xl font-bold text-gray-900">{task.title}</h1>
					<p className="text-gray-600 mt-1">
						Criada em {new Date(task.createdAt).toLocaleDateString('pt-BR')}
					</p>
				</div>
				<div className="flex space-x-3">
					<Button variant="secondary" onClick={() => navigate('/tasks')}>
						Voltar
					</Button>
					<Link to={`/tasks/edit/${task.id}`}>
						<Button>Editar Tarefa</Button>
					</Link>
				</div>
			</div>

			<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
				{/* Informações Principais */}
				<div className="lg:col-span-2 space-y-6">
					<Card className="p-6">
						<h2 className="text-xl font-semibold mb-4">Descrição</h2>
						<p className="text-gray-700 whitespace-pre-wrap">
							{task.description || 'Nenhuma descrição fornecida.'}
						</p>
					</Card>

					{/* Detalhes da Tarefa */}
					<Card className="p-6">
						<h2 className="text-xl font-semibold mb-4">Detalhes da Tarefa</h2>
						<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
							<div>
								<label className="block text-sm font-medium text-gray-600 mb-1">Status</label>
								<span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(task.status)}`}>
									{getStatusText(task.status)}
								</span>
							</div>

							<div>
								<label className="block text-sm font-medium text-gray-600 mb-1">Prioridade</label>
								<span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getPriorityColor(task.priority)}`}>
									{getPriorityText(task.priority)}
								</span>
							</div>

							<div>
								<label className="block text-sm font-medium text-gray-600 mb-1">Data de Vencimento</label>
								<p className="text-gray-900">
									{new Date(task.dueDate).toLocaleDateString('pt-BR')}
								</p>
							</div>

							<div>
								<label className="block text-sm font-medium text-gray-600 mb-1">Última Atualização</label>
								<p className="text-gray-900">
									{new Date(task.updatedAt).toLocaleDateString('pt-BR')}
								</p>
							</div>
						</div>
					</Card>
				</div>

				{/* Sidebar - Ações Rápidas */}
				<div className="space-y-6">
					<Card className="p-6">
						<h3 className="text-lg font-semibold mb-4">Ações Rápidas</h3>
						<div className="space-y-3">
							<Link to={`/tasks/edit/${task.id}`} className="block w-full">
								<Button variant="secondary" className="w-full justify-center">
									✏️ Editar Tarefa
								</Button>
							</Link>

							<Button
								variant="danger"
								className="w-full justify-center"
								onClick={async () => {
									if (window.confirm(`Tem certeza que deseja excluir a tarefa "${task.title}"?`)) {
										await removeTask(task.id);
										navigate('/tasks');
									}
								}}
							>
								🗑️ Excluir Tarefa
							</Button>
						</div>
					</Card>

					{/* Status da Tarefa */}
					<Card className="p-6">
						<h3 className="text-lg font-semibold mb-4">Status da Tarefa</h3>
						<div className="space-y-2">
							<div className="flex justify-between">
								<span className="text-gray-600">Criada:</span>
								<span className="font-medium">{new Date(task.createdAt).toLocaleDateString('pt-BR')}</span>
							</div>
							<div className="flex justify-between">
								<span className="text-gray-600">Vencimento:</span>
								<span className="font-medium">{new Date(task.dueDate).toLocaleDateString('pt-BR')}</span>
							</div>
							<div className="flex justify-between">
								<span className="text-gray-600">Atualizada:</span>
								<span className="font-medium">{new Date(task.updatedAt).toLocaleDateString('pt-BR')}</span>
							</div>
						</div>
					</Card>
				</div>
			</div>
		</div>
	);
};

export default TaskView;
