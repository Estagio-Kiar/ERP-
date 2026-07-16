import { createCrudService } from '../../lib/createCrudService'

export type ColaboradorStatus = 'active' | 'inactive'
export type PresencaStatus = 'Presente' | 'Atraso' | 'Falta'
export type CandidaturaEtapa = 'Recebida' | 'Em análise' | 'Entrevista' | 'Aprovado' | 'Rejeitado'

export interface Colaborador {
  id: string
  name: string
  cargo: string
  departamento: string
  status: ColaboradorStatus
  attendance: number
}
export type ColaboradorInput = Omit<Colaborador, 'id'>

export interface Departamento {
  id: string
  nome: string
  cargos: number
  colaboradores: number
}
export type DepartamentoInput = Omit<Departamento, 'id'>

export interface Presenca {
  id: string
  colaborador: string
  data: string
  entrada: string
  saida: string
  status: PresencaStatus
}
export type PresencaInput = Omit<Presenca, 'id'>

export interface Candidatura {
  id: string
  nome: string
  vaga: string
  etapa: CandidaturaEtapa
  data: string
}
export type CandidaturaInput = Omit<Candidatura, 'id'>

const colaboradoresSeed: Colaborador[] = [
  { id: 'col-001', name: 'Beatriz Sango', cargo: 'Gestora de CRM', departamento: 'Comercial', status: 'active', attendance: 98 },
  { id: 'col-002', name: 'Edson Kiala', cargo: 'Executivo de Vendas', departamento: 'Comercial', status: 'active', attendance: 95 },
  { id: 'col-003', name: 'Iuri Manuel', cargo: 'Analista Financeiro', departamento: 'Financeiro', status: 'active', attendance: 97 },
  { id: 'col-004', name: 'Cátia Neto', cargo: 'Técnica de RH', departamento: 'Recursos Humanos', status: 'active', attendance: 99 },
  { id: 'col-005', name: 'Ricardo Paulo', cargo: 'Desenvolvedor Backend', departamento: 'Tecnologia', status: 'inactive', attendance: 88 },
  { id: 'col-006', name: 'Sara Domingos', cargo: 'Contabilista', departamento: 'Financeiro', status: 'active', attendance: 96 },
]

const departamentosSeed: Departamento[] = [
  { id: 'dep-001', nome: 'Comercial', cargos: 3, colaboradores: 14 },
  { id: 'dep-002', nome: 'Financeiro', cargos: 2, colaboradores: 9 },
  { id: 'dep-003', nome: 'Recursos Humanos', cargos: 2, colaboradores: 5 },
  { id: 'dep-004', nome: 'Tecnologia', cargos: 4, colaboradores: 12 },
]

const presencasSeed: Presenca[] = [
  { id: 'pre-001', colaborador: 'Beatriz Sango', data: '2026-07-15', entrada: '08:02', saida: '17:05', status: 'Presente' },
  { id: 'pre-002', colaborador: 'Edson Kiala', data: '2026-07-15', entrada: '08:41', saida: '17:00', status: 'Atraso' },
  { id: 'pre-003', colaborador: 'Iuri Manuel', data: '2026-07-15', entrada: '—', saida: '—', status: 'Falta' },
  { id: 'pre-004', colaborador: 'Cátia Neto', data: '2026-07-15', entrada: '07:58', saida: '17:02', status: 'Presente' },
  { id: 'pre-005', colaborador: 'Sara Domingos', data: '2026-07-15', entrada: '08:05', saida: '17:10', status: 'Presente' },
]

const candidaturasSeed: Candidatura[] = [
  { id: 'can-001', nome: 'Miguel Afonso', vaga: 'Desenvolvedor Frontend', etapa: 'Entrevista', data: '2026-07-09' },
  { id: 'can-002', nome: 'Luena Ferreira', vaga: 'Analista de Marketing', etapa: 'Em análise', data: '2026-07-11' },
  { id: 'can-003', nome: 'Domingos Bumba', vaga: 'Técnico de Suporte', etapa: 'Recebida', data: '2026-07-14' },
  { id: 'can-004', nome: 'Adriana Sumbo', vaga: 'Contabilista Júnior', etapa: 'Aprovado', data: '2026-07-05' },
]

/** Serviço do módulo de Recursos Humanos. */
export const rhService = {
  colaboradores: createCrudService<Colaborador, ColaboradorInput>(colaboradoresSeed, (input, id) => ({ id, ...input })),
  departamentos: createCrudService<Departamento, DepartamentoInput>(departamentosSeed, (input, id) => ({ id, ...input })),
  presencas: createCrudService<Presenca, PresencaInput>(presencasSeed, (input, id) => ({ id, ...input })),
  candidaturas: createCrudService<Candidatura, CandidaturaInput>(candidaturasSeed, (input, id) => ({ id, ...input })),
}
