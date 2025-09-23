import React from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';

export const Dashboard: React.FC = () => {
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
          <div className="text-2xl font-bold text-blue-600">12</div>
          <div className="text-gray-600">Tarefas Pendentes</div>
        </Card>
        
        <Card className="p-6 text-center">
          <div className="text-2xl font-bold text-green-600">8</div>
          <div className="text-gray-600">Concluídas</div>
        </Card>
        
        <Card className="p-6 text-center">
          <div className="text-2xl font-bold text-yellow-600">3</div>
          <div className="text-gray-600">Em Andamento</div>
        </Card>
        
        <Card className="p-6 text-center">
          <div className="text-2xl font-bold text-red-600">1</div>
          <div className="text-gray-600">Atrasadas</div>
        </Card>
      </div>

      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">Atividade Recente</h2>
        <div className="space-y-3">
          <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
            <span>Tarefa "Reunião com cliente" criada</span>
            <span className="text-sm text-gray-500">há 2 horas</span>
          </div>
          <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
            <span>Tarefa "Relatório mensal" concluída</span>
            <span className="text-sm text-gray-500">há 1 dia</span>
          </div>
        </div>
      </Card>
    </div>
  );
};
