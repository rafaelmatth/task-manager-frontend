import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { Dashboard } from './pages/Dashboard';
import { Tasks } from './pages/Tasks';
import { Profile } from './pages/Profile';
import TasksCreate from './pages/tasks/Create';
import TasksEdit from './pages/tasks/Edit';
import TaskView from './pages/tasks/View';
import { ToastProvider } from './components/ui/ToastProvider';

import './index.css';

function App() {
  return (
    <>
      <ToastProvider />
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/tasks" element={<Tasks />} />
            <Route path="/tasks/create" element={<TasksCreate />} />
            <Route path="/tasks/edit/:id" element={<TasksEdit />} />
            <Route path="/tasks/view/:id" element={<TaskView />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="*" element={<div>Página não encontrada</div>} />
          </Routes>
        </Layout>
      </Router>
    </>
  );
}

export default App;
