
import React, { useState, useEffect } from 'react';
import { Card } from '../ui/Card';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { api } from '../../services/mockApi';
import { FileText, BrainCircuit, AlertTriangle, CheckSquare, ArrowUp, ArrowDown } from 'lucide-react';
import { KpiCardData, Occurrence } from '../../types';

interface DashboardData {
    kpis: {
        totalOccurrences: number;
        openOccurrences: number;
        neuroCases: number;
        pendingActions: number;
    };
    occurrencesByType: { [key: string]: number };
    neuroCasesByStatus: { [key: string]: number };
    recentOccurrences: Occurrence[];
}

const KpiCard: React.FC<KpiCardData> = ({ title, value, change, changeType, icon: Icon }) => (
    <Card>
        <div className="flex items-center">
            <div className="p-3 rounded-full bg-indigo-100 dark:bg-indigo-500/20 text-indigo-500 dark:text-indigo-400 mr-4">
                <Icon className="w-6 h-6" />
            </div>
            <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
                <p className="text-2xl font-bold text-gray-800 dark:text-white">{value}</p>
            </div>
        </div>
        <div className="mt-4 flex items-center text-sm">
            {changeType === 'increase' ? (
                <ArrowUp className="w-4 h-4 text-green-500 mr-1" />
            ) : (
                <ArrowDown className="w-4 h-4 text-red-500 mr-1" />
            )}
            <span className={changeType === 'increase' ? 'text-green-500' : 'text-red-500'}>{change}</span>
            <span className="text-gray-500 dark:text-gray-400 ml-1">no último mês</span>
        </div>
    </Card>
);

export const Dashboard: React.FC = () => {
    const [data, setData] = useState<DashboardData | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const dashboardData = await api.getDashboardData();
                setData(dashboardData);
            } catch (error) {
                console.error("Failed to fetch dashboard data", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) {
        return <div className="text-center p-10 text-gray-500 dark:text-gray-400">Carregando dashboard...</div>;
    }

    if (!data) {
        return <div className="text-center p-10 text-red-500">Falha ao carregar os dados.</div>;
    }

    const chartDataOccurrences = Object.entries(data.occurrencesByType).map(([name, value]) => ({ name, value }));
    const chartDataNeuro = Object.entries(data.neuroCasesByStatus).map(([name, value]) => ({ name, value }));
    const COLORS = ['#4F46E5', '#818CF8'];

    return (
        <div className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <KpiCard title="Total de Ocorrências" value={String(data.kpis.totalOccurrences)} change="+5" changeType="increase" icon={FileText} />
                <KpiCard title="Casos Neurodivergentes" value={String(data.kpis.neuroCases)} change="+2" changeType="increase" icon={BrainCircuit} />
                <KpiCard title="Ocorrências Abertas" value={String(data.kpis.openOccurrences)} change="-1" changeType="decrease" icon={AlertTriangle} />
                <KpiCard title="Ações Pendentes" value={String(data.kpis.pendingActions)} change="+1" changeType="increase" icon={CheckSquare} />
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                <Card className="lg:col-span-3">
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Ocorrências por Tipo</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={chartDataOccurrences}>
                            <XAxis dataKey="name" stroke="#9CA3AF" />
                            <YAxis stroke="#9CA3AF" />
                            <Tooltip contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: '0.5rem' }} />
                            <Legend />
                            <Bar dataKey="value" fill="#4F46E5" name="Quantidade"/>
                        </BarChart>
                    </ResponsiveContainer>
                </Card>
                <Card className="lg:col-span-2">
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Casos de Neurodivergência</h3>
                     <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie data={chartDataNeuro} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} fill="#8884d8" label>
                                {chartDataNeuro.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                            </Pie>
                            <Tooltip contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: '0.5rem' }}/>
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </Card>
            </div>

             <Card>
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Ocorrências Recentes</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                            <tr>
                                <th scope="col" className="px-6 py-3">Aluno</th>
                                <th scope="col" className="px-6 py-3">Turma</th>
                                <th scope="col" className="px-6 py-3">Data</th>
                                <th scope="col" className="px-6 py-3">Prioridade</th>
                                <th scope="col" className="px-6 py-3">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                           {data.recentOccurrences.map(o => (
                               <tr key={o.id} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                                   <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">{o.studentInvolved}</td>
                                   <td className="px-6 py-4 text-gray-600 dark:text-gray-300">{o.class}</td>
                                   <td className="px-6 py-4 text-gray-600 dark:text-gray-300">{o.date}</td>
                                   <td className="px-6 py-4"><span className={`px-2 py-1 rounded-full text-xs font-medium ${o.priority === 'Crítica' ? 'bg-red-200 text-red-800' : 'bg-yellow-200 text-yellow-800'}`}>{o.priority}</span></td>
                                   <td className="px-6 py-4"><span className={`px-2 py-1 rounded-full text-xs font-medium ${o.status === 'Aberto' ? 'bg-blue-200 text-blue-800' : 'bg-green-200 text-green-800'}`}>{o.status}</span></td>
                               </tr>
                           ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};
