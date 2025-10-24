
import React from 'react';
import { Card } from '../ui/Card';
import { Construction } from 'lucide-react';

export const Placeholder: React.FC<{ title: string }> = ({ title }) => {
    return (
        <div className="p-6 flex items-center justify-center h-[calc(100vh-100px)]">
            <Card className="text-center">
                <Construction className="w-16 h-16 mx-auto text-indigo-400 mb-4" />
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">{title}</h2>
                <p className="text-gray-500 dark:text-gray-400">Este módulo está em construção e será disponibilizado em breve.</p>
            </Card>
        </div>
    );
};
