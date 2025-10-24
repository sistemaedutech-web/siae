
import { User, UserRole, SchoolClass, Occurrence, OccurrencePriority, OccurrenceStatus, NeuroDivergentCase } from '../types';

let users: User[] = [
  { id: 1, name: 'Admin Master', email: 'admin@siae.com', role: UserRole.Admin, createdAt: '2023-01-15', isActive: true },
  { id: 2, name: 'Ana Coordenadora', email: 'ana.coord@siae.com', role: UserRole.Coordenação, createdAt: '2023-02-20', isActive: true },
  { id: 3, name: 'Dr. Carlos Psicólogo', email: 'carlos.psi@siae.com', role: UserRole.Psicologia, createdAt: '2023-03-10', isActive: true },
  { id: 4, name: 'Prof. Ricardo', email: 'ricardo.prof@siae.com', role: UserRole.Professor, createdAt: '2023-03-11', isActive: true },
  { id: 5, name: 'Mariana AT', email: 'mariana.at@siae.com', role: UserRole.AT, createdAt: '2023-04-01', isActive: false },
  { id: 6, name: 'Diretora Lúcia', email: 'lucia.dir@siae.com', role: UserRole.Direção, createdAt: '2023-01-10', isActive: true },
  { id: 7, name: 'Dr. Roberto Jurídico', email: 'roberto.jur@siae.com', role: UserRole.Jurídico, createdAt: '2023-05-18', isActive: true },
];

let classes: SchoolClass[] = [
    { id: 1, name: 'Turma 601', course: 'Ensino Fundamental II', shift: 'Manhã', studentsCount: 25 },
    { id: 2, name: 'Turma 702', course: 'Ensino Fundamental II', shift: 'Manhã', studentsCount: 28 },
    { id: 3, name: 'Turma 101', course: 'Ensino Médio', shift: 'Tarde', studentsCount: 32 },
    { id: 4, name: 'Turma 203', course: 'Ensino Médio', shift: 'Tarde', studentsCount: 30 },
];

const occurrences: Occurrence[] = [
    { id: 1, title: 'Discussão em sala', studentInvolved: 'João Silva', date: '2024-05-20', priority: OccurrencePriority.Média, status: OccurrenceStatus.EmAcompanhamento, class: 'Turma 601', description: 'Briga durante a aula de matemática.' },
    { id: 2, title: 'Material danificado', studentInvolved: 'Maria Oliveira', date: '2024-05-18', priority: OccurrencePriority.Baixa, status: OccurrenceStatus.Encerrado, class: 'Turma 702', description: 'Livro da biblioteca foi rasgado.' },
    { id: 3, title: 'Cyberbullying', studentInvolved: 'Carlos Souza', date: '2024-05-21', priority: OccurrencePriority.Crítica, status: OccurrenceStatus.Aberto, class: 'Turma 101', description: 'Comentários ofensivos em grupo de WhatsApp.' },
];

const neuroCases: NeuroDivergentCase[] = [
    { id: 1, studentName: 'Lucas Pereira', class: 'Turma 601', status: 'Diagnóstico Confirmado', lastUpdate: '2024-05-15' },
    { id: 2, studentName: 'Fernanda Lima', class: 'Turma 101', status: 'Suspeita', lastUpdate: '2024-05-22' },
];


const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export const api = {
  getUsers: async (): Promise<User[]> => {
    await delay(500);
    return [...users];
  },
  addUser: async (user: Omit<User, 'id' | 'createdAt'>): Promise<User> => {
    await delay(500);
    const newUser: User = { 
        ...user, 
        id: Math.max(0, ...users.map(u => u.id)) + 1, 
        createdAt: new Date().toISOString().split('T')[0] 
    };
    users.push(newUser);
    return newUser;
  },
  updateUser: async (updatedUser: User): Promise<User> => {
    await delay(500);
    users = users.map(u => u.id === updatedUser.id ? updatedUser : u);
    return updatedUser;
  },
  deleteUser: async (id: number): Promise<{ success: boolean }> => {
    await delay(500);
    users = users.filter(u => u.id !== id);
    return { success: true };
  },
  getClasses: async (): Promise<SchoolClass[]> => {
    await delay(500);
    return [...classes];
  },
  addClass: async (sclass: Omit<SchoolClass, 'id'>): Promise<SchoolClass> => {
    await delay(500);
    const newClass: SchoolClass = { ...sclass, id: Math.max(0, ...classes.map(c => c.id)) + 1 };
    classes.push(newClass);
    return newClass;
  },
  updateClass: async (updatedClass: SchoolClass): Promise<SchoolClass> => {
    await delay(500);
    classes = classes.map(c => c.id === updatedClass.id ? updatedClass : c);
    return updatedClass;
  },
  deleteClass: async (id: number): Promise<{ success: boolean }> => {
    await delay(500);
    classes = classes.filter(c => c.id !== id);
    return { success: true };
  },
  getDashboardData: async () => {
    await delay(700);
    const occurrencesByType = { 'Baixa': 10, 'Média': 15, 'Alta': 5, 'Crítica': 2 };
    const neuroCasesByStatus = { 'Diagnóstico Confirmado': 8, 'Suspeita': 5 };
    return {
      kpis: {
        totalOccurrences: occurrences.length,
        openOccurrences: occurrences.filter(o => o.status === OccurrenceStatus.Aberto).length,
        neuroCases: neuroCases.length,
        pendingActions: 3,
      },
      occurrencesByType,
      neuroCasesByStatus,
      recentOccurrences: occurrences.slice(0, 3),
    };
  },
  getOccurrences: async (): Promise<Occurrence[]> => {
    await delay(500);
    return [...occurrences];
  },
};
