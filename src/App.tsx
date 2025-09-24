import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Landing } from './pages/Landing';
import { Login } from './pages/auth/Login';
import { Register } from './pages/auth/Register';
import { Dashboard } from './pages/Dashboard';
import { Tasks } from './pages/Tasks';
import { Profile } from './pages/Profile';
import TasksCreate from './pages/tasks/Create';
import TasksEdit from './pages/tasks/Edit';
import TaskView from './pages/tasks/View';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { Layout } from './components/layout/Layout';
import { ToastProvider } from './components/ui/ToastProvider';
import './index.css';

function App() {
  return (
    <>
      <ToastProvider />    <Router>
        <Routes>
          {/* Rotas públicas */}
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Rotas protegidas */}
          <Route path="/tasks" element={
            <ProtectedRoute>
              <Layout>
                <Tasks />
              </Layout>
            </ProtectedRoute>
          } />

          <Route path="/tasks/create" element={
            <ProtectedRoute>
              <Layout>
                <TasksCreate />
              </Layout>
            </ProtectedRoute>
          } />

          <Route path="/tasks/edit/:id" element={
            <ProtectedRoute>
              <Layout>
                <TasksEdit />
              </Layout>
            </ProtectedRoute>
          } />

          <Route path="/tasks/view/:id" element={
            <ProtectedRoute>
              <Layout>
                <TaskView />
              </Layout>
            </ProtectedRoute>
          } />

          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Layout>
                <Dashboard />
              </Layout>
            </ProtectedRoute>
          } />


          <Route path="/profile" element={
            <ProtectedRoute>
              <Layout>
                <Profile />
              </Layout>
            </ProtectedRoute>
          } />

          <Route path="*" element={<div>Página não encontrada</div>} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
