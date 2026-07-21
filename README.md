# KIAR ERP — Sistema de Gestão Empresarial

Sistema ERP modular, multi-empresa, com terminologia dinâmica por indústria e acesso adaptado ao perfil de cada utilizador.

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
├── constants/               # Navigation, icons
├── context/                 # AuthContext (sessão + permissões do utilizador)
├── data/                    # JSON multi-empresa + dataLoader
├── hooks/                   # useEntityCrud, useTerminologia
├── lib/                     # createCrudService (CRUD em memória), permissions (módulos por perfil)
├── modules/
│   ├── auth/                 # Login, authService
│   ├── perfil/                # Meu Perfil (dados pessoais + resumo de acesso)
│   ├── crm/                   # Clientes, Leads, Interações
│   ├── rh/                    # Colaboradores, Departamentos, Presenças, Candidaturas
│   ├── financeiro/            # Contas a Pagar/Receber, Orçamentos
│   ├── vendas/                # Produtos, Propostas, Faturação
│   ├── business-intelligence/ # Dashboards, Relatórios, Indicadores
│   ├── configuracoes/         # Utilizadores, Permissões, Segurança, Perfil Empresa
│   └── dashboard/             # Dashboard principal (adaptado ao perfil)
├── routes/                  # AppRoutes, PrivateRoute
└── utils/                   # formatters, etc.
```

## Multi-Empresa

O sistema suporta 3 empresas com dados e módulos independentes:

| Empresa | Sector | Módulos Activos |
|---------|--------|-----------------|
| KIAR, Lda. | Tecnologia e Serviços | CRM, RH, Financeiro, Vendas, BI, Config |
| Escola Kianda | Educação | CRM, RH, Financeiro, BI, Config |
| Barbearia Master | Barbearia | CRM, RH, Financeiro, Vendas, BI, Config |

Dados em `src/data/KIAR-ERP-System.json` — 34 tabelas, schema, relações e seed data por empresa.

## Acesso por Perfil

Cada utilizador tem um **perfil** (ex: Administrador, Gestor Financeiro, Colaborador) e cada perfil tem **permissões** atribuídas por módulo (`core.perfil`, `core.permissao`, `core.perfil_permissao`).

No login, o `authService` resolve o utilizador pelo email dentro da empresa seleccionada e deriva os módulos de negócio (CRM, RH, Financeiro, Vendas, BI) a que tem acesso. Essa lista de módulos:

- filtra o menu lateral (só aparecem os módulos permitidos);
- filtra o **Dashboard**, que só mostra métricas, tabelas, gráficos e indicadores dos módulos a que o utilizador tem acesso — o mesmo dashboard fica visivelmente diferente consoante quem inicia sessão.

Ver `src/lib/permissions.ts` para o mapeamento módulo ↔ permissão.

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

### Meu Perfil
- Dados pessoais do utilizador com sessão iniciada (nome, telefone, endereço)
- Resumo de acesso: empresa, perfil, estado da conta e módulos atribuídos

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

A **password é ignorada** (qualquer valor é aceite) — o que determina o que cada conta vê é o **email** + a **empresa seleccionada** no login, porque é a partir daí que o sistema resolve o perfil e os módulos atribuídos.

### KIAR, Lda.

| Email | Perfil | Módulos visíveis |
|-------|--------|-------------------|
| goven.leya@kiar.ao | Administrador | CRM, RH, Financeiro, Vendas, BI |
| beatriz.sango@kiar.ao | Gestor | CRM, RH, Financeiro, Vendas, BI |
| iuri.manuel@kiar.ao | Gestor Financeiro | Financeiro, BI |
| catia.neto@kiar.ao | Colaborador | CRM, RH |
| ricardo.paulo@kiar.ao | Colaborador (conta inactiva) | CRM, RH |

### Escola Kianda

| Email | Perfil | Módulos visíveis |
|-------|--------|-------------------|
| diretor@escolakianda.ao | Administrador | CRM, RH, Financeiro, BI |
| secretaria@escolakianda.ao | Secretária | CRM, RH, Financeiro |
| professor1@escolakianda.ao | Professor | CRM |
| tesoureiro@escolakianda.ao | Tesoureiro | Financeiro, BI |

### Barbearia Master

| Email | Perfil | Módulos visíveis |
|-------|--------|-------------------|
| gerente@barbeariamaster.ao | Administrador | CRM, RH, Financeiro, Vendas, BI |
| recepcionista@barbeariamaster.ao | Recepcionista | CRM, Vendas |
| barbeiro1@barbeariamaster.ao | Barbeiro | CRM, Vendas |

> Sugestão para testar o acesso adaptativo: entra como `goven.leya@kiar.ao` e depois como `catia.neto@kiar.ao` (mesma empresa, KIAR) — o menu lateral e o Dashboard mudam visivelmente, porque a Cátia só tem acesso a CRM e RH.

## Notas

- Os dados são estáticos e mantidos em memória durante a sessão do browser — criar, editar ou eliminar registos altera apenas essa cópia em memória. **Recarregar a página repõe os dados originais do JSON.**
- Mudar de empresa no login recarrega todos os serviços com os dados dessa empresa (`reloadAllServices`).
