
// Fix: Import React to use React.ElementType for icon props.
import React from 'react';

export enum UserRole {
  Admin = 'Admin',
  Coordenação = 'Coordenação',
  Psicologia = 'Psicologia',
  Professor = 'Professor',
  AT = 'AT',
  Direção = 'Direção',
  Jurídico = 'Jurídico',
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  createdAt: string;
  isActive: boolean;
}

export interface SchoolClass {
  id: number;
  name: string;
  course: string;
  shift: 'Manhã' | 'Tarde' | 'Noite';
  studentsCount: number;
}

export enum OccurrencePriority {
    Baixa = 'Baixa',
    Média = 'Média',
    Alta = 'Alta',
    Crítica = 'Crítica',
}

export enum OccurrenceStatus {
    Aberto = 'Aberto',
    EmAcompanhamento = 'Em Acompanhamento',
    Encerrado = 'Encerrado',
}

export interface Occurrence {
    id: number;
    title: string;
    description: string;
    studentInvolved: string;
    date: string;
    priority: OccurrencePriority;
    status: OccurrenceStatus;
    class: string;
}

export interface NeuroDivergentCase {
    id: number;
    studentName: string;
    class: string;
    status: 'Diagnóstico Confirmado' | 'Suspeita';
    lastUpdate: string;
}

export interface KpiCardData {
    title: string;
    value: string;
    change: string;
    changeType: 'increase' | 'decrease';
    icon: React.ElementType;
}