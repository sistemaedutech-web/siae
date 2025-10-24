
import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, School, FileText, BrainCircuit, ShieldAlert, Settings, LogOut } from 'lucide-react';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/users', icon: Users, label: 'Usuários' },
  { to: '/classes', icon: School, label: 'Turmas' },
  { to: '/occurrences', icon: FileText, label: 'Ocorrências' },
  { to: '/neuro', icon: BrainCircuit, label: 'Neurodivergentes' },
  { to: '/legal', icon: ShieldAlert, label: 'Relatórios IA' },
];

const NavItem: React.FC<{ to: string, icon: React.ElementType, label: string }> = ({ to, icon: Icon, label }) => (
    <li>
        <NavLink
        to={to}
        end
        className={({ isActive }) =>
            `flex items-center p-3 rounded-lg transition-colors duration-200 ${
            isActive
                ? 'bg-indigo-600 text-white shadow-lg'
                : 'text-gray-300 hover:bg-gray-700 hover:text-white'
            }`
        }
        >
        <Icon className="w-6 h-6 mr-4" />
        <span className="font-medium">{label}</span>
        </NavLink>
    </li>
);


export const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 bg-gray-800 text-white h-screen flex flex-col p-4 fixed">
      <div className="flex items-center mb-8 px-2">
        <span className="text-3xl mr-3">🧭</span>
        <h1 className="text-2xl font-bold text-white">SIAE</h1>
      </div>
      <nav className="flex-grow">
        <ul className="space-y-2">
          {navItems.map(item => <NavItem key={item.to} {...item} />)}
        </ul>
      </nav>
      <div className="mt-auto">
        <ul className="space-y-2">
            <li>
                <a href="#" className="flex items-center p-3 rounded-lg text-gray-300 hover:bg-gray-700 hover:text-white transition-colors duration-200">
                    <Settings className="w-6 h-6 mr-4" />
                    <span className="font-medium">Configurações</span>
                </a>
            </li>
            <li>
                <a href="#" className="flex items-center p-3 rounded-lg text-gray-300 hover:bg-gray-700 hover:text-white transition-colors duration-200">
                    <LogOut className="w-6 h-6 mr-4" />
                    <span className="font-medium">Sair</span>
                </a>
            </li>
        </ul>
      </div>
    </aside>
  );
};
