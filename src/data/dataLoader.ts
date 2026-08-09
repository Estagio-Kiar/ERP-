import systemData from './KIAR-ERP-System.json'

export type ModuleKey = 'core' | 'crm' | 'rh' | 'financeiro' | 'vendas' | 'bi'

export interface EmpresaConfig {
  sistema: {
    nome: string
    versao: string
    descricao: string
    empresa: {
      nome: string
      nif: string
      setor: string
      morada: string
      telefone: string
      email: string
      site: string
    }
    seguranca: {
      duploFator: boolean
      expiracaoSessao: string
      expiracaoSessaoAtiva: boolean
      politicaPassword: string
    }
    terminologia: Record<string, string>
  }
  configuracao_modulos: {
    descricao: string
    modulos: Record<string, {
      nome: string
      codigo: string
      ativo: boolean
      obrigatorio: boolean
      descricao: string
    }>
  }
  modulos: Record<ModuleKey, {
    tabelas: Record<string, {
      colunas: Record<string, unknown>
      dados: Record<string, unknown>[]
      descricao?: string
      tipo?: string
    }>
  }>
}

let empresas: EmpresaConfig[] = [...systemData as EmpresaConfig[]]

let empresaActivaIndex = 0

export function getEmpresas(): EmpresaConfig[] {
  return empresas
}

export function getEmpresaActiva(): EmpresaConfig {
  return empresas[empresaActivaIndex]
}

export function setEmpresaActiva(index: number): void {
  if (index >= 0 && index < empresas.length) {
    empresaActivaIndex = index
  }
}

export function setEmpresaActivaByNome(nome: string): void {
  const index = empresas.findIndex(e => e.sistema.empresa.nome === nome)
  if (index !== -1) {
    empresaActivaIndex = index
  }
}

export function getModulosAtivos(): string[] {
  const empresa = getEmpresaActiva()
  return Object.entries(empresa.configuracao_modulos.modulos)
    .filter(([, config]) => config.ativo)
    .map(([key]) => key)
}

export function isModuloAtivo(modulo: string): boolean {
  const empresa = getEmpresaActiva()
  return empresa.configuracao_modulos.modulos[modulo]?.ativo ?? false
}

export function getDadosModulo<K extends ModuleKey>(
  modulo: K,
  tabela: keyof EmpresaConfig['modulos'][K]['tabelas']
): Record<string, unknown>[] {
  const empresa = getEmpresaActiva()
  const tabelaData = empresa.modulos[modulo]?.tabelas[tabela as string]
  return tabelaData?.dados ?? []
}

export function getSchemaTabela(modulo: ModuleKey, tabela: string) {
  const empresa = getEmpresaActiva()
  return empresa.modulos[modulo]?.tabelas[tabela]?.colunas ?? {}
}

export function getDadosEmpresa<T>(modulo: ModuleKey, tabela: string): T[] {
  return getDadosModulo(modulo, tabela) as T[]
}

export function getTerminologia(chave: string): string {
  const empresa = getEmpresaActiva()
  return empresa.sistema.terminologia[chave] ?? chave
}
