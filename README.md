# WMC ERP - Backend

Backend do sistema ERP WMC desenvolvido com NestJS, seguindo Clean Architecture e DDD.

## 📋 Pré-requisitos

- **Node.js** >= 18.x
- **npm** >= 9.x (ou yarn/pnpm)
- **Git** (opcional)

## 🚀 Passo a Passo para Rodar

### 1. Instalar Dependências

Na raiz do projeto, execute:

```bash
npm install
```

Isso instalará as dependências de todos os workspaces (shared e backend).

### 2. Build do Shared Kernel

O pacote compartilhado precisa ser compilado antes do backend:

```bash
npm run build:shared
```

Ou execute diretamente:

```bash
cd packages/shared
npm run build
cd ../..
```

### 3. Configurar Banco de Dados (Prisma)

#### 3.1. Gerar o Cliente Prisma

```bash
npm run prisma:generate
```

Ou:

```bash
cd packages/backend
npm run prisma:generate
cd ../..
```

#### 3.2. Criar o Banco de Dados e Executar Migrações

```bash
npm run prisma:migrate
```

Isso criará o arquivo `packages/backend/prisma/dev.db` (SQLite) e aplicará o schema.

### 4. Iniciar o Servidor

#### Modo Desenvolvimento (com hot-reload):

```bash
npm run dev:backend
```

#### Modo Produção:

```bash
# Primeiro, fazer build
npm run build:backend

# Depois, iniciar
cd packages/backend
npm run start:prod
```

O servidor estará disponível em: **http://localhost:3000**

A API terá o prefixo `/api`, então os endpoints estarão em: **http://localhost:3000/api**

## 📡 Endpoints da API

### Status da API
- `GET /api` - Status da API e lista de endpoints

### Produto
- `POST /api/produto` - Criar produto
- `GET /api/produto` - Listar produtos (paginação: `?page=1&limit=10`)
- `GET /api/produto/:id` - Buscar produto por ID
- `PUT /api/produto/:id` - Atualizar produto
- `DELETE /api/produto/:id` - Excluir produto (soft delete)

### Cliente
- `POST /api/cliente` - Criar cliente
- `GET /api/cliente` - Listar clientes (paginação: `?page=1&limit=10`)
- `GET /api/cliente/:id` - Buscar cliente por ID
- `PUT /api/cliente/:id` - Atualizar cliente
- `DELETE /api/cliente/:id` - Excluir cliente (soft delete)

### Venda
- `POST /api/venda` - Criar venda com itens
- `GET /api/venda` - Listar vendas (paginação: `?page=1&limit=10`)
- `GET /api/venda/:id` - Buscar venda por ID (com itens)
- `PUT /api/venda/:id` - Atualizar venda
- `DELETE /api/venda/:id` - Excluir venda (soft delete)

## 🧪 Testando a API

### Exemplo: Criar um Produto

```bash
curl -X POST http://localhost:3000/api/produto \
  -H "Content-Type: application/json" \
  -d '{
    "descricao": "Produto Teste",
    "preco": 100.50,
    "situacao": 1
  }'
```

### Exemplo: Criar um Cliente

```bash
curl -X POST http://localhost:3000/api/cliente \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Cliente Teste",
    "situacao": 1
  }'
```

### Exemplo: Criar uma Venda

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

**Nota:** O preço será buscado automaticamente do produto. Se quiser sobrescrever, adicione `"preco": 150.00` no item.

## 🗄️ Prisma Studio

Para visualizar e gerenciar o banco de dados através de uma interface gráfica:

```bash
npm run prisma:studio
```

Isso abrirá o Prisma Studio em: **http://localhost:5555**

## 📁 Estrutura do Projeto

```
wmc-erp-backend/
├── packages/
│   ├── shared/              # Shared Kernel
│   │   ├── src/
│   │   │   ├── domain/      # Entidades e Domain Services
│   │   │   └── shared/      # Enums, Interfaces, Regras
│   │   └── package.json
│   └── backend/            # Backend NestJS
│       ├── src/
│       │   ├── domain/     # Use Cases e Interfaces
│       │   ├── infrastructure/  # Repositories Prisma
│       │   ├── produto/    # Módulo Produto
│       │   ├── cliente/    # Módulo Cliente
│       │   └── venda/      # Módulo Venda
│       ├── prisma/
│       │   └── schema.prisma
│       └── package.json
├── package.json            # Workspace root
└── README.md
```

## 🔧 Scripts Disponíveis

### Na raiz do projeto:

- `npm run build` - Build de todos os pacotes
- `npm run build:shared` - Build apenas do shared kernel
- `npm run build:backend` - Build apenas do backend
- `npm run dev:backend` - Inicia o servidor em modo desenvolvimento
- `npm run prisma:generate` - Gera o cliente Prisma
- `npm run prisma:migrate` - Executa migrações do banco
- `npm run prisma:studio` - Abre o Prisma Studio

### No pacote shared:

- `npm run build` - Compila TypeScript
- `npm run watch` - Modo watch (recompila automaticamente)

### No pacote backend:

- `npm run build` - Build do NestJS
- `npm run dev` - Modo desenvolvimento
- `npm run start` - Inicia o servidor
- `npm run start:prod` - Inicia em modo produção
- `npm run prisma:generate` - Gera cliente Prisma
- `npm run prisma:migrate` - Executa migrações
- `npm run prisma:studio` - Abre Prisma Studio

## 🎯 Características da Arquitetura

- ✅ **Clean Architecture** - Separação clara de camadas
- ✅ **DDD** - Domain-Driven Design
- ✅ **Shared Kernel** - Código compartilhado entre web e mobile
- ✅ **Regras Centralizadas** - Cálculos fiscais em um único lugar
- ✅ **Enum Centralizado** - Situacao reutilizável
- ✅ **Repository Pattern** - Abstração de acesso a dados
- ✅ **Use Cases** - Lógica de aplicação isolada

## 📝 Notas Importantes

1. **Ordem de execução importante:**
   - Primeiro: `npm install`
   - Segundo: `npm run build:shared`
   - Terceiro: `npm run prisma:generate`
   - Quarto: `npm run prisma:migrate`
   - Por último: `npm run dev:backend`

2. **Banco de Dados:** O projeto usa SQLite por padrão (`dev.db`). Para produção, altere o `datasource` no `schema.prisma`.

3. **Porta:** A porta padrão é 3000. Para alterar, defina a variável de ambiente `PORT` ou modifique `main.ts`.

4. **Hot Reload:** O modo desenvolvimento (`dev:backend`) recarrega automaticamente ao salvar arquivos.

## 🐛 Troubleshooting

### Erro: "Cannot find module '@wmc/shared'"
- Execute `npm run build:shared` primeiro

### Erro: "Prisma Client not generated"
- Execute `npm run prisma:generate`

### Erro: "Database not found"
- Execute `npm run prisma:migrate` para criar o banco

### Erro de porta em uso
- Altere a porta no `main.ts` ou defina `PORT=3001` antes de iniciar

