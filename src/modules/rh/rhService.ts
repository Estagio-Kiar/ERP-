import { createCrudService } from '../../lib/createCrudService'
import { getDadosEmpresa } from '../../data/dataLoader'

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

interface ColaboradorJson {
  id: string
  entidade_id: string
  departamento_id: string
  cargo_id: string
  data_admissao: string
  status: string
}

interface EntidadeJson {
  id: string
  nome: string
}

interface DepartamentoJson {
  id: string
  nome: string
}

interface CargoJson {
  id: string
  departamento_id: string
  nome: string
}

interface PresencaJson {
  id: string
  colaborador_id: string
  data: string
  hora_entrada: string | null
  hora_saida: string | null
  status: string
}

function mapColaborador(c: ColaboradorJson, entidades: EntidadeJson[], departamentos: DepartamentoJson[], cargos: CargoJson[]): Colaborador {
  const ent = entidades.find(e => e.id === c.entidade_id)
  const dept = departamentos.find(d => d.id === c.departamento_id)
  const cargo = cargos.find(cg => cg.id === c.cargo_id)
  return {
    id: c.id,
    name: ent?.nome ?? 'Desconhecido',
    cargo: cargo?.nome ?? 'Sem cargo',
    departamento: dept?.nome ?? 'Sem departamento',
    status: c.status === 'activo' ? 'active' : 'inactive',
    attendance: 95,
  }
}

function mapDepartamento(d: DepartamentoJson, cargos: CargoJson[], colaboradores: ColaboradorJson[]): Departamento {
  return {
    id: d.id,
    nome: d.nome,
    cargos: cargos.filter(c => c.departamento_id === d.id).length,
    colaboradores: colaboradores.filter(c => c.departamento_id === d.id).length,
  }
}

function mapPresenca(p: PresencaJson, colaboradores: ColaboradorJson[], entidades: EntidadeJson[]): Presenca {
  const col = colaboradores.find(c => c.id === p.colaborador_id)
  const ent = entidades.find(e => e.id === col?.entidade_id)
  const statusMap: Record<string, PresencaStatus> = { presente: 'Presente', atrasado: 'Atraso', ausente: 'Falta' }
  return {
    id: p.id,
    colaborador: ent?.nome ?? 'Desconhecido',
    data: p.data,
    entrada: p.hora_entrada ?? '—',
    saida: p.hora_saida ?? '—',
    status: statusMap[p.status] ?? 'Falta',
  }
}

function loadColaboradores(): Colaborador[] {
  const cols = getDadosEmpresa<ColaboradorJson>('rh', 'colaborador')
  const ents = getDadosEmpresa<EntidadeJson>('crm', 'entidade')
  const deps = getDadosEmpresa<DepartamentoJson>('rh', 'departamento')
  const cargos = getDadosEmpresa<CargoJson>('rh', 'cargo')
  return cols.map(c => mapColaborador(c, ents, deps, cargos))
}

function loadDepartamentos(): Departamento[] {
  const deps = getDadosEmpresa<DepartamentoJson>('rh', 'departamento')
  const cargos = getDadosEmpresa<CargoJson>('rh', 'cargo')
  const cols = getDadosEmpresa<ColaboradorJson>('rh', 'colaborador')
  return deps.map(d => mapDepartamento(d, cargos, cols))
}

function loadPresencas(): Presenca[] {
  const pres = getDadosEmpresa<PresencaJson>('rh', 'presenca')
  const cols = getDadosEmpresa<ColaboradorJson>('rh', 'colaborador')
  const ents = getDadosEmpresa<EntidadeJson>('crm', 'entidade')
  return pres.map(p => mapPresenca(p, cols, ents))
}

export const rhService = {
  colaboradores: createCrudService<Colaborador, ColaboradorInput>(loadColaboradores(), (input, id) => ({ id, ...input })),
  departamentos: createCrudService<Departamento, DepartamentoInput>(loadDepartamentos(), (input, id) => ({ id, ...input })),
  presencas: createCrudService<Presenca, PresencaInput>(loadPresencas(), (input, id) => ({ id, ...input })),
  candidaturas: createCrudService<Candidatura, CandidaturaInput>([], (input, id) => ({ id, ...input })),

  reload() {
    this.colaboradores.reload(loadColaboradores())
    this.departamentos.reload(loadDepartamentos())
    this.presencas.reload(loadPresencas())
    this.candidaturas.reload([])
  },
}
