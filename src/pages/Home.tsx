import React, { useState } from 'react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';

export const Home: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Dados:', formData);
  };

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="text-center">
        <Card className="p-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Task Manager App
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Gerencie suas tarefas de forma eficiente com nossa interface moderna e responsiva
          </p>
        </Card>
      </section>

      {/* Features Grid */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Funcionalidades</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {['Criação de Tarefas', 'Organização por Projetos', 'Colaboração em Equipe', 'Prazos e Lembretes', 'Relatórios Detalhados', 'Mobile Friendly'].map((feature, index) => (
            <Card key={index} className="p-6">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-primary-600 font-bold">{index + 1}</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature}</h3>
              <p className="text-gray-600">Descrição da funcionalidade {index + 1}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Demo Form */}
      <section>
        <Card className="p-6 max-w-md mx-auto">
          <h2 className="text-xl font-semibold mb-4">Demo Interativa</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Nome"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              placeholder="Digite seu nome"
            />
            
            <Input
              label="Email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              placeholder="Digite seu email"
            />
            
            <Button type="submit" className="w-full">
              Testar Funcionalidade
            </Button>
          </form>
        </Card>
      </section>
    </div>
  );
};
