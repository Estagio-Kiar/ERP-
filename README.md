# KIAR ERP — Sistema de Gestão Empresarial

Sistema ERP modular, multi-empresa, com terminologia dinâmica por indústria.

## Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4
- React Router v6
- Framer Motion
- Phosphor Icons

## Arquitectura

```
src/
├── components/ui/          # Componentes genéricos (DataTable, Modal, Button, etc.)
├── components/layout/      # Sidebar, Topbar, AppLayout, ModuleShell
├── constants/              # Navigation, icons
├── context/                # AuthContext
├── data/                   # JSON multi-empresa + dataLoader
├── hooks/                  # useEntityCrud, useTerminologia
├── lib/                    # createCrudService (fábrica CRUD em memória)
├── modules/
│   ├── auth/               # Login, authService
│   ├── crm/                # Clientes, Leads, Interações
│   ├── rh/                 # Colaboradores, Departamentos, Presenças, Candidaturas
│   ├── financeiro/         # Contas a Pagar/Receber, Orçamentos
│   ├── vendas/             # Produtos, Propostas, Faturação
│   ├── business-intelligence/  # Dashboards, Relatórios, Indicadores
│   ├── configuracoes/      # Utilizadores, Permissões, Segurança, Perfil Empresa
│   └── dashboard/          # Dashboard principal
├── routes/                 # AppRoutes, PrivateRoute
└── utils/                  # formatters, etc.
```

## Multi-Empresa

O sistema suporta 3 empresas com dados e módulos independentes:

| Empresa | Sector | Módulos Activos |
|---------|--------|-----------------|
| KIAR, Lda. | Tecnologia e Serviços | CRM, RH, Financeiro, Vendas, BI, Config |
| Escola Kianda | Educação | CRM, RH, Financeiro, Config |
| Barbearia Master | Barbearia | CRM, Financeiro, Config |

Dados em `src/data/KIAR-ERP-System.json` — 34 tabelas, schema, relaciones e seed data por empresa.

## Terminologia Dinâmica

Cada empresa define a sua própria linguagem em `sistema.terminologia`:

| Chave | KIAR | Escola Kianda | Barbearia Master |
|-------|------|---------------|------------------|
| `clientes` | Clientes | Alunos | Clientes |
| `leads` | Leads | Encarregados | Potenciais Clientes |
| `interacoes` | Interações | Contactos | Atendimentos |
| `colaboradores` | Colaboradores | Professores | Barbeiros |
| `produtos` | Produtos | Serviços | Produtos |
| `faturas` | Faturas | Pagamentos | Faturas |
| `modulo_crm` | CRM | Registo Escolar | CRM |
| `modulo_rh` | Recursos Humanos | Corpo Docente | Equipa |
| `modulo_bi` | Business Intelligence | Relatórios | Desempenho |

Uso nos componentes:

```tsx
import { useTerminologia } from '../hooks/useTerminologia'

function MinhaPagina() {
  const { t } = useTerminologia()
  return <h1>{t('clientes')}</h1>  // "Alunos" se Escola Kianda
}
```

## Módulos

### CRM
- Clientes (com sentimento IA)
- Leads (pipeline com score de qualificação)
- Interações (chamadas, emails, reuniões)

### Recursos Humanos
- Colaboradores (com assiduidade)
- Cargos e Departamentos
- Presenças
- Candidaturas

### Financeiro
- Contas a Pagar / Receber
- Orçamentos (planeado vs. real)

### Vendas
- Produtos / Serviços
- Propostas Comerciais
- Faturação

### Business Intelligence
- Dashboards com widgets
- Relatórios agendados
- Indicadores (KPIs) com metas

### Configurações
- Utilizadores e Perfis
- Permissões por módulo
- Segurança (2FA, expiração de sessão)
- Perfil da Empresa

## Arranque

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Output em `dist/`.

## Credenciais de Demo

Qualquer email e password funcionam. Selecionar empresa no login.

| Empresa | Email de teste |
|---------|---------------|
| KIAR, Lda. | goven.leya@kiar.ao |
| Escola Kianda | diretor@escolakianda.ao |
| Barbearia Master | gerente@barbeariamaster.ao |

## DE RELOAD NA PAGINA PARA ACTUALIZAR OS DADOS DO JSON
