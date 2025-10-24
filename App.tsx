
import React from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { Dashboard } from './components/pages/Dashboard';
import { Users } from './components/pages/Users';
import { Classes } from './components/pages/Classes';
import { LegalReportAI } from './components/pages/LegalReportAI';
import { Placeholder } from './components/pages/Placeholder';

const pageTitles: { [key: string]: string } = {
    '/': 'Dashboard',
    '/users': 'Gerenciamento de Usuários',
    '/classes': 'Gerenciamento de Turmas',
    '/occurrences': 'Gestão de Ocorrências',
    '/neuro': 'Acompanhamento de Neurodivergentes',
    '/legal': 'Relatórios Jurídicos com IA',
};

const MainContent = () => {
    const location = useLocation();
    const title = pageTitles[location.pathname] || 'SIAE';

    return (
        <div className="flex-grow flex flex-col">
            <Header title={title} />
            <main className="flex-grow overflow-y-auto bg-gray-100 dark:bg-gray-900">
                <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/users" element={<Users />} />
                    <Route path="/classes" element={<Classes />} />
                    <Route path="/legal" element={<LegalReportAI />} />
                    <Route path="/occurrences" element={<Placeholder title="Ocorrências" />} />
                    <Route path="/neuro" element={<Placeholder title="Neurodivergentes" />} />
                </Routes>
            </main>
        </div>
    );
};


const App: React.FC = () => {
  return (
    <HashRouter>
        <div className="flex h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200">
            <Sidebar />
            <div className="flex-grow ml-64">
                <MainContent />
            </div>
        </div>
    </HashRouter>
  );
};

export default App;
