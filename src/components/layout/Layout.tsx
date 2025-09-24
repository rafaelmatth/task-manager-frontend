import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { Button } from '../ui/Button';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuthStore();

  const isActive = (path: string) => {
    return location.pathname === path ? 'text-primary-600 font-semibold' : 'text-gray-600 hover:text-gray-900';
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <Link to="/" className="text-2xl font-bold text-gray-900">
              TaskFlow
            </Link>
            
            {isAuthenticated ? (
              <div className="flex items-center space-x-6">
                <nav className="flex space-x-6">
                  <Link to="/" className={`font-medium ${isActive('/')}`}>
                    Dashboard
                  </Link>
                  <Link to="/tasks" className={`font-medium ${isActive('/tasks')}`}>
                    Tarefas
                  </Link>
                  <Link to="/projects" className={`font-medium ${isActive('/projects')}`}>
                    Projetos
                  </Link>
                </nav>
                
                <div className="flex items-center space-x-4">
                  <span className="text-gray-700">Olá, {user?.name}</span>
                  <Button variant="secondary" size="sm" onClick={handleLogout}>
                    Sair
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex space-x-4">
                <Link to="/login">
                  <Button variant="secondary">Entrar</Button>
                </Link>
                <Link to="/register">
                  <Button>Cadastrar</Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </header>
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
};
