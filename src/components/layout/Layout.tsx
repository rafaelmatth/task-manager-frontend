import React from 'react';
import { Link, useLocation } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path ? 'text-primary-600 font-semibold' : 'text-gray-600 hover:text-gray-900';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <Link to="/" className="text-2xl font-bold text-gray-900">
              Task Manager
            </Link>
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
              <Link to="/profile" className={`font-medium ${isActive('/profile')}`}>
                Perfil
              </Link>
            </nav>
          </div>
        </div>
      </header>
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
};
