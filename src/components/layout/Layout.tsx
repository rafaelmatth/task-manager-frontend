import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { Button } from '../ui/Button';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuthStore();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActive = (path: string) => {
    return location.pathname === path ? 'text-primary-600 font-semibold' : 'text-gray-600 hover:text-gray-900';
  };

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200 relative z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <Link to={isAuthenticated ? "/dashboard" : "/"} className="text-2xl font-bold text-gray-900">
              TaskFlow
            </Link>

            {/* Menu Desktop */}
            {isAuthenticated ? (
              <div className="hidden md:flex items-center space-x-6">
                <nav className="flex space-x-6">
                  <Link to="/dashboard" className={`font-medium ${isActive('/dashboard')}`}>
                    Dashboard
                  </Link>
                  <Link to="/tasks" className={`font-medium ${isActive('/tasks')}`}>
                    Tarefas
                  </Link>
                  <Link to="/profile" className={`font-medium ${isActive('/profile')}`}>
                    Perfil
                  </Link>
                </nav>

                <div className="flex items-center space-x-4">
                  <div className="hidden lg:flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-bold text-primary-600">
                        {getInitials(user?.name || 'U')}
                      </span>
                    </div>
                    <span className="text-gray-700">Olá, {user?.name}</span>
                  </div>
                  <Button variant="secondary" size="sm" onClick={handleLogout}>
                    Sair
                  </Button>
                </div>
              </div>
            ) : (
              <div className="hidden md:flex space-x-4">
                <Link to="/login">
                  <Button variant="secondary">Entrar</Button>
                </Link>
                <Link to="/register">
                  <Button>Cadastrar</Button>
                </Link>
              </div>
            )}

            {/* Menu Mobile - Botão Hamburguer */}
            <div className="md:hidden">
              {isAuthenticated ? (
                <button
                  onClick={toggleMobileMenu}
                  className="p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  aria-label="Abrir menu"
                >
                  <div className="w-6 h-6 flex flex-col justify-center space-y-1">
                    <span className={`block h-0.5 w-6 bg-current transform transition duration-300 ease-in-out ${isMobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
                    <span className={`block h-0.5 w-6 bg-current transition duration-300 ease-in-out ${isMobileMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
                    <span className={`block h-0.5 w-6 bg-current transform transition duration-300 ease-in-out ${isMobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
                  </div>
                </button>
              ) : (
                <div className="flex space-x-2">
                  <Link to="/login">
                    <Button variant="secondary" size="sm">Entrar</Button>
                  </Link>
                  <Link to="/register">
                    <Button size="sm">Cadastrar</Button>
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Menu Mobile - Dropdown */}
          {isAuthenticated && isMobileMenuOpen && (
            <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-gray-200 shadow-lg z-50">
              <div className="px-4 py-4">
                <div className="flex flex-col space-y-4">
                  {/* Informações do usuário */}
                  <div className="flex items-center space-x-3 pb-3 border-b border-gray-100">
                    <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-bold text-primary-600">
                        {getInitials(user?.name || 'U')}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{user?.name}</p>
                      <p className="text-sm text-gray-600">{user?.email}</p>
                    </div>
                  </div>

                  {/* Navegação */}
                  <nav className="flex flex-col space-y-2">
                    <Link
                      to="/dashboard"
                      className={`px-3 py-2 rounded-lg font-medium flex items-center space-x-2 ${isActive('/dashboard') ? 'bg-primary-50 text-primary-600' : 'text-gray-600 hover:bg-gray-100'}`}
                      onClick={closeMobileMenu}
                    >
                      <span>📊</span>
                      <span>Dashboard</span>
                    </Link>
                    <Link
                      to="/tasks"
                      className={`px-3 py-2 rounded-lg font-medium flex items-center space-x-2 ${isActive('/tasks') ? 'bg-primary-50 text-primary-600' : 'text-gray-600 hover:bg-gray-100'}`}
                      onClick={closeMobileMenu}
                    >
                      <span>📋</span>
                      <span>Tarefas</span>
                    </Link>
                    <Link
                      to="/profile"
                      className={`px-3 py-2 rounded-lg font-medium flex items-center space-x-2 ${isActive('/profile') ? 'bg-primary-50 text-primary-600' : 'text-gray-600 hover:bg-gray-100'}`}
                      onClick={closeMobileMenu}
                    >
                      <span>👤</span>
                      <span>Perfil</span>
                    </Link>
                  </nav>

                  {/* Ações */}
                  <div className="pt-3 border-t border-gray-100">
                    <Button
                      variant="danger"
                      className="w-full justify-center"
                      onClick={handleLogout}
                    >
                      Sair
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 md:py-8 relative z-10">
        {children}
      </main>

      {/* Overlay para mobile - Só aparece quando menu está aberto */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={closeMobileMenu}
        />
      )}
    </div>
  );
};
