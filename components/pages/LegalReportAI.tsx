
import React, { useState, useEffect } from 'react';
import { Occurrence } from '../../types';
import { api } from '../../services/mockApi';
import { generateLegalReport } from '../../services/geminiService';
import { Button } from '../ui/Button';
// Fix: Import ShieldAlert icon from lucide-react.
import { Sparkles, FileText, ShieldAlert } from 'lucide-react';
import { Card } from '../ui/Card';

interface ReportData {
  resumoFactual: string;
  analiseRiscoJuridico: string;
  recomendacoes: string[];
  sugestaoComunicacao: string;
}

const ReportDisplay: React.FC<{ report: ReportData }> = ({ report }) => (
    <Card className="mt-6 animate-fade-in">
        <h3 className="text-xl font-bold text-indigo-600 dark:text-indigo-400 mb-4 flex items-center">
            <FileText className="mr-2" />
            Relatório Técnico Gerado
        </h3>
        <div className="space-y-4 text-gray-700 dark:text-gray-300">
            <div>
                <h4 className="font-semibold text-gray-800 dark:text-white">1. Resumo Factual</h4>
                <p className="mt-1">{report.resumoFactual}</p>
            </div>
            <div>
                <h4 className="font-semibold text-gray-800 dark:text-white">2. Análise de Risco Jurídico</h4>
                <p className="mt-1">{report.analiseRiscoJuridico}</p>
            </div>
            <div>
                <h4 className="font-semibold text-gray-800 dark:text-white">3. Recomendações</h4>
                <ul className="list-disc list-inside mt-1 space-y-1">
                    {report.recomendacoes.map((rec, index) => <li key={index}>{rec}</li>)}
                </ul>
            </div>
            <div>
                <h4 className="font-semibold text-gray-800 dark:text-white">4. Sugestão de Comunicação aos Responsáveis</h4>
                <p className="mt-1 p-4 bg-gray-100 dark:bg-gray-700 rounded-md border border-gray-200 dark:border-gray-600 italic">"{report.sugestaoComunicacao}"</p>
            </div>
        </div>
    </Card>
);


export const LegalReportAI: React.FC = () => {
    const [occurrences, setOccurrences] = useState<Occurrence[]>([]);
    const [selectedOccurrenceId, setSelectedOccurrenceId] = useState<string>('');
    const [loading, setLoading] = useState(false);
    const [report, setReport] = useState<ReportData | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadOccurrences = async () => {
            const data = await api.getOccurrences();
            // Filter for critical occurrences to demonstrate a relevant use case
            const criticalOccurrences = data.filter(o => o.priority === 'Crítica');
            setOccurrences(criticalOccurrences);
            if (criticalOccurrences.length > 0) {
                setSelectedOccurrenceId(String(criticalOccurrences[0].id));
            }
        };
        loadOccurrences();
    }, []);

    const handleGenerateReport = async () => {
        if (!selectedOccurrenceId) {
            setError('Por favor, selecione uma ocorrência.');
            return;
        }
        setLoading(true);
        setReport(null);
        setError(null);

        try {
            const selectedOccurrence = occurrences.find(o => o.id === parseInt(selectedOccurrenceId));
            if (selectedOccurrence) {
                // For simplicity, we'll pass all occurrences as history for the selected student's name
                const studentHistory = occurrences.filter(o => o.studentInvolved === selectedOccurrence.studentInvolved && o.id !== selectedOccurrence.id);
                const reportJsonString = await generateLegalReport(selectedOccurrence, studentHistory);
                const parsedReport = JSON.parse(reportJsonString);
                setReport(parsedReport);
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Ocorreu um erro desconhecido.');
        } finally {
            setLoading(false);
        }
    };
    
    return (
        <div className="p-6">
            <Card>
                <div className="flex items-center mb-4">
                    <ShieldAlert className="w-8 h-8 text-indigo-500 mr-3" />
                    <div>
                        <h2 className="text-xl font-semibold text-gray-800 dark:text-white">Gerador de Relatório Jurídico com IA</h2>
                        <p className="text-gray-500 dark:text-gray-400">Crie relatórios técnicos com base em evidências educacionais.</p>
                    </div>
                </div>
                
                <div className="space-y-4">
                     <div>
                        <label htmlFor="occurrence" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Selecione a Ocorrência (Crítica)</label>
                        <select
                            id="occurrence"
                            value={selectedOccurrenceId}
                            onChange={e => setSelectedOccurrenceId(e.target.value)}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                        >
                            <option value="" disabled>-- Selecione --</option>
                            {occurrences.map(o => (
                                <option key={o.id} value={o.id}>{`#${o.id} - ${o.title} (${o.studentInvolved})`}</option>
                            ))}
                        </select>
                    </div>
                    <Button onClick={handleGenerateReport} disabled={loading || !selectedOccurrenceId} icon={Sparkles}>
                        {loading ? 'Gerando Relatório...' : 'Gerar Relatório com IA'}
                    </Button>
                </div>
            </Card>

            {error && <div className="mt-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-md">{error}</div>}

            {loading && (
                <div className="mt-6 text-center text-gray-600 dark:text-gray-300">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500 mx-auto mb-2"></div>
                    Analisando dados e gerando relatório...
                </div>
            )}
            
            {report && <ReportDisplay report={report} />}
        </div>
    );
};