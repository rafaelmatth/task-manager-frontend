import React from 'react';
import { Card } from '../components/ui/Card';

export const Projects: React.FC = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Projetos</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-2">Website Corporativo</h3>
          <p className="text-gray-600 mb-4">Desenvolvimento do novo site da empresa</p>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-500">5 tarefas</span>
            <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">Ativo</span>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-2">App Mobile</h3>
          <p className="text-gray-600 mb-4">Aplicativo para dispositivos móveis</p>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-500">12 tarefas</span>
            <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">Concluído</span>
          </div>
        </Card>
      </div>
    </div>
  );
};
