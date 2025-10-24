
import React from 'react';
import { Bell, Search } from 'lucide-react';

export const Header: React.FC<{ title: string }> = ({ title }) => {
    return (
        <header className="bg-white dark:bg-gray-800 shadow-sm p-4 sticky top-0 z-10">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white">{title}</h2>
                <div className="flex items-center space-x-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Buscar..."
                            className="bg-gray-100 dark:bg-gray-700 border border-transparent focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 rounded-md pl-10 pr-4 py-2 text-gray-700 dark:text-gray-200"
                        />
                    </div>
                    <button className="relative p-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
                        <Bell className="w-6 h-6" />
                        <span className="absolute top-0 right-0 h-3 w-3 bg-red-500 rounded-full border-2 border-white dark:border-gray-800"></span>
                    </button>
                    <div className="flex items-center space-x-3">
                        <img
                            src="https://picsum.photos/seed/admin/40/40"
                            alt="Admin Avatar"
                            className="w-10 h-10 rounded-full"
                        />
                        <div>
                            <p className="font-semibold text-gray-800 dark:text-white">Admin Master</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Administrador</p>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};
