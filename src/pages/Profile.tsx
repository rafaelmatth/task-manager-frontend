import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useAuthStore } from '../store/authStore';

export const Profile: React.FC = () => {
  const { user, logout } = useAuthStore();
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implementar atualização do perfil quando a API tiver endpoint
    alert('Funcionalidade de atualização de perfil em desenvolvimento!');
  };

  const handleLogout = () => {
    if (window.confirm('Tem certeza que deseja sair?')) {
      logout();
    }
  };

  if (!user) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-red-600">Usuário não encontrado</div>
      </div>
    );
  }

  // Função para obter as iniciais do nome
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Meu Perfil</h1>
        <Button variant="danger" onClick={handleLogout}>
          Sair
        </Button>
      </div>
      
      <Card className="p-6">
        <div className="flex items-center space-x-4 mb-6">
          <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center">
            <span className="text-2xl font-bold text-primary-600">
              {getInitials(user.name)}
            </span>
          </div>
          <div>
            <h2 className="text-xl font-semibold">{user.name}</h2>
            <p className="text-gray-600">{user.email}</p>
            <p className="text-sm text-gray-500">
              Membro desde {user.createdAt ? new Date(user.createdAt).toLocaleDateString('pt-BR') : 'data não disponível'}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Input
                label="Nome"
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Seu nome completo"
              />
            </div>
            <div>
              <Input
                label="Email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="seu@email.com"
                disabled // Email geralmente não pode ser alterado
              />
            </div>
          </div>

          <div className="mt-6 flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-600">
                ID do usuário: <span className="font-mono">{user.id}</span>
              </p>
            </div>
            <Button type="submit" disabled>
              Salvar Alterações
            </Button>
          </div>
        </form>
      </Card>
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Estatísticas</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-primary-600">-</div>
            <div className="text-sm text-gray-600">Tarefas Totais</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-yellow-600">-</div>
            <div className="text-sm text-gray-600">Pendentes</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-blue-600">-</div>
            <div className="text-sm text-gray-600">Em Andamento</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-green-600">-</div>
            <div className="text-sm text-gray-600">Concluídas</div>
          </div>
        </div>
      </Card>

      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <div className="flex">
          <div className="flex-shrink-0">
            <span className="text-yellow-400">💡</span>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-yellow-800">
              Funcionalidade em desenvolvimento
            </h3>
            <div className="mt-2 text-sm text-yellow-700">
              <p>
                A atualização do perfil estará disponível em breve. 
                Enquanto isso, você pode visualizar suas informações.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
