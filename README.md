<div align="center">

# 🏢 WMC ERP - Backend

**Sistema ERP completo desenvolvido com NestJS, Clean Architecture e Domain-Driven Design**

[![Node.js](https://img.shields.io/badge/Node.js-18.x-green.svg)](https://nodejs.org/)
[![NestJS](https://img.shields.io/badge/NestJS-10.x-red.svg)](https://nestjs.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue.svg)](https://www.typescriptlang.org/)
[![Prisma](https://img.shields.io/badge/Prisma-5.7-2D3748.svg)](https://www.prisma.io/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

[Características](#-características) •
[Instalação](#-instalação-rápida) •
[Arquitetura](#-arquitetura) •
[API](#-endpoints-da-api) •
[Testes](#-testando-a-api) •
[Troubleshooting](#-troubleshooting)

</div>

---

## 📖 Índice

- [Sobre o Projeto](#-sobre-o-projeto)
- [Tecnologias](#-tecnologias)
- [Características](#-características)
- [Instalação Rápida](#-instalação-rápida)
- [Arquitetura](#-arquitetura)
- [Modelo de Dados](#-modelo-de-dados)
- [Endpoints da API](#-endpoints-da-api)
- [Testando a API](#-testando-a-api)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [Scripts Disponíveis](#-scripts-disponíveis)
- [Troubleshooting](#-troubleshooting)
- [Contribuindo](#-contribuindo)

---

## 💡 Sobre o Projeto

O **WMC ERP** é um sistema de gestão empresarial (ERP) moderno desenvolvido para gerenciar produtos, clientes e vendas. O backend foi construído utilizando as melhores práticas de desenvolvimento, incluindo **Clean Architecture**, **Domain-Driven Design (DDD)** e **Shared Kernel** para máxima manutenibilidade e escalabilidade.

### Principais Funcionalidades

- ✅ **Gestão de Produtos** - CRUD completo com soft delete
- ✅ **Gestão de Clientes** - Cadastro e gerenciamento de clientes
- ✅ **Controle de Vendas** - Criação de vendas com múltiplos itens
- ✅ **Cálculos Fiscais** - Cálculo automático de ICMS e totalizadores
- ✅ **Paginação** - Listagens otimizadas com suporte a paginação
- ✅ **Soft Delete** - Exclusão lógica de registros

---

## 🛠 Tecnologias

Este projeto foi desenvolvido com as seguintes tecnologias:

| Tecnologia | Descrição |
|------------|-----------|
| **[Node.js](https://nodejs.org/)** | Runtime JavaScript de alta performance |
| **[NestJS](https://nestjs.com/)** | Framework Node.js progressivo e escalável |
| **[TypeScript](https://www.typescriptlang.org/)** | JavaScript com tipagem estática |
| **[Prisma](https://www.prisma.io/)** | ORM moderno para TypeScript/Node.js |
| **[SQLite](https://www.sqlite.org/)** | Banco de dados leve (dev) - PostgreSQL pronto para produção |
| **[npm workspaces](https://docs.npmjs.com/cli/v7/using-npm/workspaces)** | Gerenciamento de monorepo |

---

## ⚡ Características

- ✨ **Clean Architecture** - Separação clara entre domínio, aplicação e infraestrutura
- ✨ **DDD (Domain-Driven Design)** - Modelagem rica do domínio com entidades e serviços
- ✨ **Shared Kernel** - Código compartilhado reutilizável entre diferentes plataformas
- ✨ **Repository Pattern** - Abstração completa de acesso a dados
- ✨ **Use Cases** - Lógica de negócio isolada e testável
- ✨ **Regras de Negócio Centralizadas** - Cálculos fiscais em um único lugar
- ✨ **Type Safety** - TypeScript em toda a aplicação
- ✨ **Hot Reload** - Desenvolvimento ágil com recarga automática
- ✨ **API RESTful** - Endpoints bem estruturados e documentados

---

## 🚀 Instalação Rápida

### 📋 Pré-requisitos

- **Node.js** >= 18.x
- **npm** >= 9.x (ou yarn/pnpm)
- **Git**

### 🎯 Início Rápido (TL;DR)

```bash
# Clone o repositório
git clone <seu-repositorio-git>
cd wmc-erp-backend

# Instale as dependências
npm install

# Build do shared kernel
npm run build:shared

# Configure o banco de dados
npm run prisma:generate
npm run prisma:migrate

# Inicie o servidor
npm run dev:backend
```

🎉 **Pronto!** Acesse **http://localhost:3000/api**

---

## 🔧 Passo a Passo Detalhado

### 1️⃣ Instalar Dependências

Na raiz do projeto, execute:

```bash
npm install
```

> 💡 Este comando instalará automaticamente as dependências de todos os workspaces (shared e backend) graças ao npm workspaces.

### 2️⃣ Build do Shared Kernel

O pacote compartilhado (`@wmc/shared`) precisa ser compilado antes do backend:

```bash
npm run build:shared
```

<details>
<summary>📌 Ou execute diretamente no pacote shared</summary>

```bash
cd packages/shared
npm run build
cd ../..
```
</details>

> ⚠️ **Importante:** Este passo é obrigatório pois o backend importa tipos e entidades do shared kernel.

### 3️⃣ Configurar Banco de Dados (Prisma)

#### 3.1. Gerar o Cliente Prisma

```bash
npm run prisma:generate
```

<details>
<summary>📌 Ou execute diretamente no backend</summary>

```bash
cd packages/backend
npm run prisma:generate
cd ../..
```
</details>

#### 3.2. Criar o Banco de Dados e Executar Migrações

```bash
npm run prisma:migrate
```

> 📁 Isso criará o arquivo `packages/backend/prisma/dev.db` (SQLite) e aplicará todas as migrações do schema.

### 4️⃣ Iniciar o Servidor

#### 🔥 Modo Desenvolvimento (com hot-reload):

```bash
npm run dev:backend
```

#### 🚀 Modo Produção:

```bash
# 1. Fazer build
npm run build:backend

# 2. Iniciar
cd packages/backend
npm run start:prod
```

### 🌐 URLs de Acesso

| Serviço | URL | Descrição |
|---------|-----|-----------|
| **API** | http://localhost:3000/api | Endpoints REST da aplicação |
| **Prisma Studio** | http://localhost:5555 | Interface gráfica do banco de dados |
| **Health Check** | http://localhost:3000/api | Status da API |

---

## 🏗 Arquitetura

O projeto segue os princípios de **Clean Architecture** e **Domain-Driven Design (DDD)**, organizados em camadas bem definidas:

```
┌─────────────────────────────────────────────────────────┐
│                     Camada de Apresentação              │
│          (Controllers, DTOs, HTTP Handlers)             │
├─────────────────────────────────────────────────────────┤
│                  Camada de Aplicação                    │
│          (Use Cases, Business Logic)                    │
├─────────────────────────────────────────────────────────┤
│                   Camada de Domínio                     │
│    (Entities, Domain Services, Interfaces)              │
│              📦 Shared Kernel                           │
├─────────────────────────────────────────────────────────┤
│                 Camada de Infraestrutura                │
│      (Repositories, Database, External Services)        │
└─────────────────────────────────────────────────────────┘
```

### Princípios Arquiteturais

1. **Separação de Responsabilidades** - Cada camada tem uma responsabilidade única e bem definida
2. **Inversão de Dependência** - Módulos de alto nível não dependem de módulos de baixo nível
3. **Testabilidade** - Use Cases isolados permitem testes unitários eficazes
4. **Reutilização** - Shared Kernel compartilha código entre diferentes aplicações (web, mobile, desktop)
5. **Manutenibilidade** - Estrutura clara facilita evolução e manutenção do código

---

## 📊 Modelo de Dados

```
┌──────────────┐       ┌──────────────┐       ┌──────────────┐
│   Cliente    │       │    Venda     │       │   Produto    │
├──────────────┤       ├──────────────┤       ├──────────────┤
│ id (PK)      │───┐   │ id (PK)      │   ┌───│ id (PK)      │
│ nome         │   │   │ data         │   │   │ descricao    │
│ situacao     │   └──→│ idCliente(FK)│   │   │ preco        │
│ createdAt    │       │ valorICMS    │   │   │ situacao     │
│ updatedAt    │       │ valorTotal   │   │   │ createdAt    │
│ deletedAt    │       │ createdAt    │   │   │ updatedAt    │
└──────────────┘       │ updatedAt    │   │   │ deletedAt    │
                       │ deletedAt    │   │   └──────────────┘
                       └──────┬───────┘   │
                              │           │
                       ┌──────┴───────────┴───┐
                       │     ItemVenda        │
                       ├──────────────────────┤
                       │ id (PK)              │
                       │ idVenda (FK)         │
                       │ idProduto (FK)       │
                       │ qtde                 │
                       │ preco                │
                       │ percentualICMS       │
                       │ valorICMS            │
                       │ valorTotal           │
                       └──────────────────────┘
```

### Entidades Principais

- **Cliente**: Cadastro de clientes do sistema
- **Produto**: Catálogo de produtos comercializados
- **Venda**: Registro de vendas realizadas
- **ItemVenda**: Itens individuais de cada venda (relação N:N entre Venda e Produto)

---

## 📡 Endpoints da API

### 🔍 Status da API

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| `GET` | `/api` | Status da API e lista de endpoints disponíveis |

### 📦 Produto

| Método | Endpoint | Descrição | Parâmetros |
|--------|----------|-----------|------------|
| `POST` | `/api/produto` | Criar novo produto | Body: `{ descricao, preco, situacao }` |
| `GET` | `/api/produto` | Listar todos os produtos | Query: `?page=1&limit=10` |
| `GET` | `/api/produto/:id` | Buscar produto por ID | Param: `id` |
| `PUT` | `/api/produto/:id` | Atualizar produto | Param: `id`, Body: dados a atualizar |
| `DELETE` | `/api/produto/:id` | Excluir produto (soft delete) | Param: `id` |

### 👥 Cliente

| Método | Endpoint | Descrição | Parâmetros |
|--------|----------|-----------|------------|
| `POST` | `/api/cliente` | Criar novo cliente | Body: `{ nome, situacao }` |
| `GET` | `/api/cliente` | Listar todos os clientes | Query: `?page=1&limit=10` |
| `GET` | `/api/cliente/:id` | Buscar cliente por ID | Param: `id` |
| `PUT` | `/api/cliente/:id` | Atualizar cliente | Param: `id`, Body: dados a atualizar |
| `DELETE` | `/api/cliente/:id` | Excluir cliente (soft delete) | Param: `id` |

### 🛒 Venda

| Método | Endpoint | Descrição | Parâmetros |
|--------|----------|-----------|------------|
| `POST` | `/api/venda` | Criar venda com itens | Body: `{ idCliente, itens[] }` |
| `GET` | `/api/venda` | Listar todas as vendas | Query: `?page=1&limit=10` |
| `GET` | `/api/venda/:id` | Buscar venda por ID (com itens) | Param: `id` |
| `PUT` | `/api/venda/:id` | Atualizar venda | Param: `id`, Body: dados a atualizar |
| `DELETE` | `/api/venda/:id` | Excluir venda (soft delete) | Param: `id` |

> 💡 **Dica:** Utilize o Prisma Studio (`npm run prisma:studio`) para visualizar os dados em tempo real!

---

## 🧪 Testando a API

### Fluxo Completo de Teste

Aqui está um exemplo completo de como testar todas as funcionalidades do sistema:

#### 1️⃣ Criar um Produto

```bash
curl -X POST http://localhost:3000/api/produto \
  -H "Content-Type: application/json" \
  -d '{
    "descricao": "Notebook Dell Inspiron 15",
    "preco": 3500.00,
    "situacao": 1
  }'
```

**Resposta esperada:**
```json
{
  "id": 1,
  "descricao": "Notebook Dell Inspiron 15",
  "preco": 3500.00,
  "situacao": 1,
  "createdAt": "2026-03-20T10:30:00.000Z"
}
```

#### 2️⃣ Criar um Cliente

```bash
curl -X POST http://localhost:3000/api/cliente \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "João Silva",
    "situacao": 1
  }'
```

**Resposta esperada:**
```json
{
  "id": 1,
  "nome": "João Silva",
  "situacao": 1,
  "createdAt": "2026-03-20T10:31:00.000Z"
}
```

#### 3️⃣ Criar uma Venda

```bash
curl -X POST http://localhost:3000/api/venda \
  -H "Content-Type: application/json" \
  -d '{
    "idCliente": 1,
    "itens": [
      {
        "idProduto": 1,
        "qtde": 2,
        "percentualICMS": 18
      }
    ]
  }'
```

**Resposta esperada:**
```json
{
  "id": 1,
  "idCliente": 1,
  "data": "2026-03-20T10:32:00.000Z",
  "valorICMS": 1260.00,
  "valorTotal": 7000.00,
  "itens": [
    {
      "id": 1,
      "idProduto": 1,
      "qtde": 2,
      "preco": 3500.00,
      "percentualICMS": 18,
      "valorICMS": 1260.00,
      "valorTotal": 7000.00
    }
  ]
}
```

> 💡 **Nota:** O preço é buscado automaticamente do produto cadastrado. Para sobrescrever, adicione `"preco": 150.00` no item.

#### 4️⃣ Listar Produtos com Paginação

```bash
curl "http://localhost:3000/api/produto?page=1&limit=10"
```

#### 5️⃣ Buscar Venda por ID (com detalhes)

```bash
curl http://localhost:3000/api/venda/1
```

#### 6️⃣ Atualizar um Produto

```bash
curl -X PUT http://localhost:3000/api/produto/1 \
  -H "Content-Type: application/json" \
  -d '{
    "preco": 3299.99
  }'
```

#### 7️⃣ Excluir um Cliente (Soft Delete)

```bash
curl -X DELETE http://localhost:3000/api/cliente/1
```

### 🧰 Ferramentas Recomendadas

- **[Postman](https://www.postman.com/)** - Cliente HTTP completo
- **[Insomnia](https://insomnia.rest/)** - Alternativa ao Postman
- **[HTTPie](https://httpie.io/)** - Cliente HTTP para terminal
- **[Prisma Studio](#-prisma-studio)** - Interface gráfica do banco de dados

---

## 🗄️ Prisma Studio

Para visualizar e gerenciar o banco de dados através de uma interface gráfica moderna:

```bash
npm run prisma:studio
```

🌐 **Acesse:** http://localhost:5555

### Funcionalidades do Prisma Studio

- ✅ Visualização de todos os dados em tempo real
- ✅ Criação, edição e exclusão de registros
- ✅ Navegação entre relacionamentos
- ✅ Filtros e ordenação
- ✅ Interface intuitiva e moderna

---

## 📁 Estrutura do Projeto

```
wmc-erp-backend/
├── packages/
│   ├── shared/                              # 📦 Shared Kernel (Código Reutilizável)
│   │   ├── src/
│   │   │   ├── domain/                      # 🏛️ Camada de Domínio
│   │   │   │   ├── cliente/
│   │   │   │   │   ├── entities/            # Cliente Entity
│   │   │   │   │   └── services/            # ClienteDomainService
│   │   │   │   ├── produto/
│   │   │   │   │   ├── entities/            # Produto Entity
│   │   │   │   │   └── services/            # ProdutoDomainService
│   │   │   │   └── venda/
│   │   │   │       ├── entities/            # Venda, ItemVenda Entities
│   │   │   │       └── services/            # VendaDomainService
│   │   │   └── shared/                      # 🔧 Utilitários Compartilhados
│   │   │       ├── enum/                    # Situacao (Ativo/Inativo)
│   │   │       ├── interface/               # PaginationParams
│   │   │       └── rules/                   # CalculoFiscal
│   │   ├── dist/                            # ⚙️ Build compilado
│   │   └── package.json
│   │
│   └── backend/                             # 🚀 Backend NestJS
│       ├── src/
│       │   ├── domain/                      # 🎯 Use Cases e Contratos
│       │   │   ├── cliente/
│       │   │   │   ├── repositories/        # IClienteRepository (Interface)
│       │   │   │   └── useCases/            # Create, Get, Update, Delete
│       │   │   ├── produto/
│       │   │   │   ├── repositories/        # IProdutoRepository (Interface)
│       │   │   │   └── useCases/            # Create, Get, Update, Delete
│       │   │   └── venda/
│       │   │       ├── repositories/        # IVendaRepository, IProdutoRepository
│       │   │       └── useCases/            # Create, Get, Update, Delete
│       │   │
│       │   ├── infrastructure/              # 🔌 Infraestrutura
│       │   │   └── database/
│       │   │       └── prisma/              # Implementações Prisma
│       │   │           ├── prisma.service.ts
│       │   │           ├── prisma-cliente.repository.ts
│       │   │           ├── prisma-produto.repository.ts
│       │   │           ├── prisma-produto-adapter.repository.ts
│       │   │           └── prisma-venda.repository.ts
│       │   │
│       │   ├── cliente/                     # 🎛️ Módulo Cliente (NestJS)
│       │   │   ├── dto/                     # DTOs de Request/Response
│       │   │   ├── cliente.controller.ts    # REST Controller
│       │   │   ├── cliente.service.ts       # Orquestração Use Cases
│       │   │   └── cliente.module.ts        # Módulo NestJS
│       │   │
│       │   ├── produto/                     # 🎛️ Módulo Produto (NestJS)
│       │   │   ├── dto/
│       │   │   ├── produto.controller.ts
│       │   │   ├── produto.service.ts
│       │   │   └── produto.module.ts
│       │   │
│       │   ├── venda/                       # 🎛️ Módulo Venda (NestJS)
│       │   │   ├── dto/
│       │   │   ├── venda.controller.ts
│       │   │   ├── venda.service.ts
│       │   │   └── venda.module.ts
│       │   │
│       │   ├── app.module.ts                # Módulo raiz da aplicação
│       │   ├── app.controller.ts            # Controller raiz (Health Check)
│       │   └── main.ts                      # Bootstrap da aplicação
│       │
│       ├── prisma/
│       │   ├── schema.prisma                # 🗃️ Schema do banco de dados
│       │   ├── migrations/                  # Histórico de migrações
│       │   └── dev.db                       # Banco SQLite (gerado)
│       │
│       └── package.json
│
├── package.json                             # 📦 Workspace root config
├── package-lock.json
├── .gitignore
└── README.md                                # 📖 Este arquivo
```

### 📂 Descrição das Camadas

| Camada | Localização | Responsabilidade |
|--------|-------------|------------------|
| **Apresentação** | `src/*/controller.ts` | Controllers REST, validação de entrada |
| **Aplicação** | `src/*/service.ts` | Orquestração de Use Cases |
| **Domínio** | `src/domain/*/useCases` | Lógica de negócio, regras |
| **Infraestrutura** | `src/infrastructure/` | Acesso a dados, serviços externos |
| **Shared Kernel** | `packages/shared/` | Código compartilhado reutilizável |

---

## 🔧 Scripts Disponíveis

### 📋 Na raiz do projeto (recomendado)

| Script | Descrição |
|--------|-----------|
| `npm install` | Instala dependências de todos os workspaces |
| `npm run build` | Build de todos os pacotes (shared + backend) |
| `npm run build:shared` | 🔨 Build apenas do shared kernel |
| `npm run build:backend` | 🔨 Build apenas do backend |
| `npm run dev:backend` | 🔥 Inicia servidor em modo desenvolvimento |
| `npm run prisma:generate` | ⚙️ Gera o cliente Prisma |
| `npm run prisma:migrate` | 🗃️ Executa migrações do banco de dados |
| `npm run prisma:studio` | 🎨 Abre o Prisma Studio (GUI) |

### 📦 No pacote shared (`cd packages/shared`)

| Script | Descrição |
|--------|-----------|
| `npm run build` | Compila TypeScript para JavaScript |
| `npm run watch` | Modo watch (recompila automaticamente) |
| `npm run clean` | Remove a pasta dist |

### 🚀 No pacote backend (`cd packages/backend`)

| Script | Descrição |
|--------|-----------|
| `npm run build` | Build de produção do NestJS |
| `npm run dev` | Inicia servidor com hot-reload |
| `npm run start` | Inicia servidor (requer build) |
| `npm run start:prod` | Inicia em modo produção otimizado |
| `npm run format` | Formata código com Prettier |
| `npm run lint` | Executa ESLint e corrige erros |
| `npm run test` | Executa testes unitários (Jest) |
| `npm run test:watch` | Executa testes em modo watch |
| `npm run test:cov` | Gera relatório de cobertura |
| `npm run prisma:generate` | Gera cliente Prisma |
| `npm run prisma:migrate` | Executa migrações |
| `npm run prisma:studio` | Abre Prisma Studio |

---

## 📝 Notas Importantes

### ⚠️ Ordem de Execução

A ordem de execução dos comandos é **crítica** para o funcionamento correto:

```mermaid
graph TD
    A[npm install] --> B[npm run build:shared]
    B --> C[npm run prisma:generate]
    C --> D[npm run prisma:migrate]
    D --> E[npm run dev:backend]
```

1. **Primeiro:** `npm install` - Instala todas as dependências
2. **Segundo:** `npm run build:shared` - Compila o shared kernel
3. **Terceiro:** `npm run prisma:generate` - Gera cliente Prisma
4. **Quarto:** `npm run prisma:migrate` - Cria banco de dados
5. **Por último:** `npm run dev:backend` - Inicia o servidor

### 🗃️ Banco de Dados

- **Desenvolvimento:** SQLite (`packages/backend/prisma/dev.db`)
- **Produção:** Altere o `datasource` no `schema.prisma` para PostgreSQL, MySQL, etc.

```prisma
// Para PostgreSQL em produção
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

### 🌐 Configuração de Porta

Por padrão, a API roda na porta **3000**. Para alterar:

**Opção 1: Variável de ambiente**
```bash
PORT=8080 npm run dev:backend
```

**Opção 2: Modificar `main.ts`**
```typescript
await app.listen(process.env.PORT || 8080);
```

### 🔥 Hot Reload

O modo desenvolvimento (`npm run dev:backend`) utiliza o **Nest CLI** com hot-reload automático. Qualquer alteração nos arquivos `.ts` recarregará o servidor instantaneamente.

---

## 🐛 Troubleshooting

### ❌ Erro: "Cannot find module '@wmc/shared'"

**Causa:** O pacote shared não foi compilado ou o build falhou.

**Solução:**
```bash
# Limpe e recompile o shared kernel
cd packages/shared
npm run clean
npm run build
cd ../..
```

---

### ❌ Erro: "Prisma Client not generated"

**Causa:** O cliente Prisma não foi gerado após mudanças no schema.

**Solução:**
```bash
npm run prisma:generate
```

**Quando executar novamente:**
- Após modificar `schema.prisma`
- Após clonar o repositório pela primeira vez
- Após atualizar o Prisma

---

### ❌ Erro: "Database not found" ou "Table does not exist"

**Causa:** O banco de dados não foi criado ou as migrações não foram aplicadas.

**Solução:**
```bash
# Execute as migrações
npm run prisma:migrate

# Se o problema persistir, recrie o banco
rm packages/backend/prisma/dev.db
npm run prisma:migrate
```

---

### ❌ Erro: "Port 3000 is already in use"

**Causa:** Outra aplicação está usando a porta 3000.

**Soluções:**

**Opção 1:** Encerrar o processo usando a porta
```bash
# Linux/Mac
lsof -ti:3000 | xargs kill -9

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

**Opção 2:** Usar outra porta
```bash
PORT=3001 npm run dev:backend
```

---

### ❌ Erro: "typescript: command not found"

**Causa:** TypeScript não está instalado globalmente ou nas dependências.

**Solução:**
```bash
# Reinstale as dependências
npm install
```

---

### ❌ Erro: Mudanças não estão sendo refletidas

**Causa:** Cache do NestJS ou problemas com hot-reload.

**Solução:**
```bash
# Limpe o cache e reinicie
rm -rf packages/backend/dist
npm run dev:backend
```

---

### ❌ Erro: "Module build failed" durante desenvolvimento

**Causa:** Dependências circulares ou problemas de importação.

**Solução:**
1. Verifique se o shared kernel foi compilado: `npm run build:shared`
2. Reinicie o servidor: `Ctrl+C` e `npm run dev:backend`
3. Verifique imports circulares no código

---

### 💡 Dicas Gerais

| Problema | Solução Rápida |
|----------|----------------|
| API não responde | Verifique se o servidor está rodando em `http://localhost:3000` |
| Dados não aparecem | Verifique o banco com `npm run prisma:studio` |
| Erro de compilação TypeScript | Execute `npm run build:shared` novamente |
| Mudanças no schema não aplicadas | Execute `npm run prisma:generate` e `npm run prisma:migrate` |

---

## 🤝 Contribuindo

Contribuições são sempre bem-vindas! Siga os passos abaixo para contribuir:

### Como Contribuir

1. **Fork** o projeto
2. **Clone** seu fork
   ```bash
   git clone https://github.com/seu-usuario/wmc-erp-backend.git
   ```
3. **Crie uma branch** para sua feature
   ```bash
   git checkout -b feature/minha-feature
   ```
4. **Faça suas alterações** e commite
   ```bash
   git commit -m "feat: adiciona nova funcionalidade X"
   ```
5. **Push** para o repositório
   ```bash
   git push origin feature/minha-feature
   ```
6. **Abra um Pull Request**

### 📜 Padrões de Commit

Utilizamos [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` - Nova funcionalidade
- `fix:` - Correção de bug
- `docs:` - Mudanças na documentação
- `style:` - Formatação, ponto e vírgula, etc
- `refactor:` - Refatoração de código
- `test:` - Adição ou correção de testes
- `chore:` - Atualizações de build, configs, etc

### ✅ Checklist antes do PR

- [ ] Código segue os padrões do projeto
- [ ] Testes foram adicionados/atualizados
- [ ] Documentação foi atualizada
- [ ] Build passa sem erros (`npm run build`)
- [ ] Lint passa sem erros (`npm run lint`)
- [ ] Commits seguem o padrão Conventional Commits

---

## 📄 Licença

Este projeto está sob a licença **MIT**. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

## 👨‍💻 Autores

Desenvolvido com ❤️ pela equipe WMC.

---

## 📞 Suporte

Se você tiver alguma dúvida ou precisar de ajuda:

- 📧 **Email:** suporte@wmc.com.br
- 🐛 **Issues:** [GitHub Issues](https://github.com/seu-usuario/wmc-erp-backend/issues)
- 📖 **Wiki:** [Documentação Completa](https://github.com/seu-usuario/wmc-erp-backend/wiki)

---

## 🎯 Roadmap

Funcionalidades planejadas para as próximas versões:

- [ ] Autenticação e autorização (JWT)
- [ ] Testes unitários e de integração
- [ ] Documentação Swagger/OpenAPI
- [ ] Logs estruturados
- [ ] Cache com Redis
- [ ] Fila de processamento (Bull)
- [ ] WebSockets para atualizações em tempo real
- [ ] Upload de arquivos
- [ ] Relatórios em PDF
- [ ] API GraphQL (alternativa ao REST)
- [ ] Docker e Docker Compose
- [ ] CI/CD com GitHub Actions
- [ ] Deploy automatizado
- [ ] Monitoramento e métricas

---

## 🙏 Agradecimentos

- [NestJS](https://nestjs.com/) - Framework incrível para Node.js
- [Prisma](https://www.prisma.io/) - ORM moderno e produtivo
- [TypeScript](https://www.typescriptlang.org/) - JavaScript com superpoderes

---

<div align="center">

**⭐ Se este projeto te ajudou, considere dar uma estrela no GitHub! ⭐**

[![GitHub Stars](https://img.shields.io/github/stars/seu-usuario/wmc-erp-backend?style=social)](https://github.com/seu-usuario/wmc-erp-backend)

</div>

