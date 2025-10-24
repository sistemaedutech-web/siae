
import React, { useState, useEffect, useCallback } from 'react';
import { api } from '../../services/mockApi';
import { SchoolClass } from '../../types';
import { Button } from '../ui/Button';
import { Plus, Edit, Trash2 } from 'lucide-react';

const ClassModal: React.FC<{
  schoolClass: SchoolClass | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (schoolClass: SchoolClass | Omit<SchoolClass, 'id'>) => void;
}> = ({ schoolClass, isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState<Partial<SchoolClass>>({});

  useEffect(() => {
    setFormData(schoolClass ? { ...schoolClass } : { name: '', course: '', shift: 'Manhã', studentsCount: 0 });
  }, [schoolClass]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === 'number' ? parseInt(value) || 0 : value }));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData as SchoolClass);
  };
  
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">{schoolClass ? 'Editar Turma' : 'Adicionar Turma'}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Nome da Turma</label>
            <input type="text" name="name" id="name" value={formData.name || ''} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
          </div>
          <div>
            <label htmlFor="course" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Curso</label>
            <input type="text" name="course" id="course" value={formData.course || ''} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
          </div>
          <div>
            <label htmlFor="shift" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Turno</label>
            <select name="shift" id="shift" value={formData.shift || ''} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white">
              <option>Manhã</option>
              <option>Tarde</option>
              <option>Noite</option>
            </select>
          </div>
          <div>
            <label htmlFor="studentsCount" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Nº de Alunos</label>
            <input type="number" name="studentsCount" id="studentsCount" value={formData.studentsCount || 0} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
          </div>
          <div className="flex justify-end space-x-4 pt-4">
            <Button type="button" variant="secondary" onClick={onClose}>Cancelar</Button>
            <Button type="submit">Salvar</Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export const Classes: React.FC = () => {
    const [classes, setClasses] = useState<SchoolClass[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedClass, setSelectedClass] = useState<SchoolClass | null>(null);

    const fetchClasses = useCallback(async () => {
        setLoading(true);
        try {
            const data = await api.getClasses();
            setClasses(data);
        } catch (error) {
            console.error("Failed to fetch classes", error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchClasses();
    }, [fetchClasses]);
    
    const handleSave = async (schoolClass: SchoolClass | Omit<SchoolClass, 'id'>) => {
        if ('id' in schoolClass) {
            await api.updateClass(schoolClass as SchoolClass);
        } else {
            await api.addClass(schoolClass);
        }
        fetchClasses();
        setIsModalOpen(false);
        setSelectedClass(null);
    };

    const handleDelete = async (id: number) => {
        if (window.confirm('Tem certeza que deseja excluir esta turma?')) {
            await api.deleteClass(id);
            fetchClasses();
        }
    };
    
    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-gray-800 dark:text-white">Gerenciamento de Turmas</h2>
                <Button icon={Plus} onClick={() => { setSelectedClass(null); setIsModalOpen(true); }}>Adicionar Turma</Button>
            </div>
            {loading ? <p>Carregando...</p> : (
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                        <thead className="bg-gray-50 dark:bg-gray-700">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Turma</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Curso</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Turno</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Alunos</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Ações</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                            {classes.map(c => (
                                <tr key={c.id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{c.name}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">{c.course}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">{c.shift}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">{c.studentsCount}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                                        <Button size="sm" variant="ghost" icon={Edit} onClick={() => { setSelectedClass(c); setIsModalOpen(true); }} />
                                        <Button size="sm" variant="ghost" className="text-red-500 hover:text-red-700 hover:bg-red-100" icon={Trash2} onClick={() => handleDelete(c.id)} />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
            <ClassModal schoolClass={selectedClass} isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSave={handleSave} />
        </div>
    );
};
