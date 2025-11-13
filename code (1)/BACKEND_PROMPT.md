# WorkBox Backend - Prompt Completo para IA

Crie um backend completo em Node.js + Express + PostgreSQL + Prisma para o sistema WorkBox de gestão de patrimônio e estoque.

## Stack Tecnológica

- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **ORM**: Prisma
- **Banco**: PostgreSQL 14+
- **Autenticação**: JWT (jsonwebtoken)
- **Validação**: Zod
- **Segurança**: bcrypt, helmet, cors
- **Upload**: Multer (para XMLs)
- **XML Parser**: xml2js

## Schema Prisma Completo

\`\`\`prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model Empresa {
  id_empresa         Int       @id @default(autoincrement())
  nome_empresa       String    @db.VarChar(255)
  cnpj               String    @unique @db.VarChar(18)
  email_empresarial  String?   @db.VarChar(255)
  telefone           String?   @db.VarChar(20)
  cep                String?   @db.VarChar(9)
  estado             String?   @db.Char(2)
  cidade             String?   @db.VarChar(100)
  bairro             String?   @db.VarChar(100)
  endereco           String?   @db.VarChar(100)
  numero             String?   @db.VarChar(10)
  complemento        String?   @db.VarChar(100)
  referencia         String?   @db.VarChar(255)
  status_ativo       Boolean   @default(true)
  data_criacao       DateTime  @default(now())
  data_atualizacao   DateTime  @updatedAt
  
  departamentos      Departamento[]
  usuarios           Usuario[]
  categorias         CategoriasProdutos[]
  estoque            EstoqueProduto[]
  bens               BemPatrimonial[]
  notas_fiscais      NotaFiscal[]
  tickets            Ticket[]
  relatorios         Relatorio[]
  logs               LogAuditoria[]
  cargos             Cargo[]

  @@map("empresas")
}

model Permissao {
  id_permissao              Int       @id @default(autoincrement())
  nome_permissao            String    @db.VarChar(50)
  descricao                 String?   @db.Text
  nivel_acesso              Int
  pode_gerenciar_usuarios   Boolean   @default(false)
  pode_gerenciar_empresas   Boolean   @default(false)
  pode_gerenciar_patrimonio Boolean   @default(false)
  pode_gerenciar_estoque    Boolean   @default(false)
  pode_gerenciar_fiscal     Boolean   @default(false)
  pode_gerar_relatorios     Boolean   @default(false)
  data_criacao              DateTime  @default(now())
  
  usuarios                  Usuario[]

  @@map("permissoes")
}

model Departamento {
  id_departamento   Int       @id @default(autoincrement())
  id_empresa        Int
  nome_departamento String    @db.VarChar(255)
  descricao         String?   @db.Text
  responsavel       String?   @db.VarChar(255)
  telefone          String?   @db.VarChar(20)
  email             String?   @db.VarChar(255)
  status_ativo      Boolean   @default(true)
  data_criacao      DateTime  @default(now())
  data_atualizacao  DateTime  @updatedAt
  
  empresa           Empresa   @relation(fields: [id_empresa], references: [id_empresa], onDelete: Cascade)
  cargos            Cargo[]
  bens              BemPatrimonial[]
  movimentacoes     MovimentacaoEstoque[]
  tickets           Ticket[]

  @@map("departamentos")
}

model Cargo {
  id_cargo           Int       @id @default(autoincrement())
  id_empresa         Int
  id_departamento    Int
  nome_cargo         String    @db.VarChar(100)
  descricao          String?   @db.Text
  departamento       String?   @db.VarChar(100)
  nivel_hierarquico  Int?
  status_ativo       Boolean   @default(true)
  data_criacao       DateTime  @default(now())
  
  empresa            Empresa       @relation(fields: [id_empresa], references: [id_empresa], onDelete: Cascade)
  departamentoRel    Departamento  @relation(fields: [id_departamento], references: [id_departamento], onDelete: Cascade)
  usuarios           Usuario[]

  @@map("cargos")
}

model Usuario {
  id_usuario       Int       @id @default(autoincrement())
  id_empresa       Int
  id_cargo         Int?
  id_permissao     Int
  nome             String    @db.VarChar(255)
  email            String    @unique @db.VarChar(255)
  senha_usuario    String    @db.VarChar(255)
  telefone         String?   @db.VarChar(20)
  status_ativo     Boolean   @default(true)
  data_criacao     DateTime  @default(now())
  data_atualizacao DateTime  @updatedAt
  ultimo_login     DateTime?
  
  empresa          Empresa   @relation(fields: [id_empresa], references: [id_empresa], onDelete: Cascade)
  cargo            Cargo?    @relation(fields: [id_cargo], references: [id_cargo], onDelete: SetNull)
  permissao        Permissao @relation(fields: [id_permissao], references: [id_permissao], onDelete: Restrict)
  
  movimentacoes_estoque MovimentacaoEstoque[]
  movimentacoes_bens    MovimentacaoBem[]
  tickets_solicitados   Ticket[]              @relation("TicketSolicitante")
  tickets_responsavel   Ticket[]              @relation("TicketResponsavel")
  relatorios            Relatorio[]
  logs                  LogAuditoria[]

  @@map("usuarios")
}

model CategoriasProdutos {
  id_categoria      Int       @id @default(autoincrement())
  id_empresa        Int
  nome_categoria    String    @db.VarChar(255)
  descricao         String?   @db.Text
  tipo_categoria    String?   @db.VarChar(50)
  vida_util_meses   Int?
  taxa_depreciacao  Decimal?  @db.Decimal(5, 2)
  status_ativo      Boolean   @default(true)
  data_criacao      DateTime  @default(now())
  
  empresa           Empresa   @relation(fields: [id_empresa], references: [id_empresa], onDelete: Cascade)
  produtos          EstoqueProduto[]
  bens              BemPatrimonial[]
  tickets           Ticket[]

  @@map("categorias_produtos")
}

model EstoqueProduto {
  id_produto          Int       @id @default(autoincrement())
  id_empresa          Int
  id_categoria        Int?
  codigo              String    @db.VarChar(255)
  descricao           String    @db.VarChar(500)
  quantidade_estoque  Int       @default(0)
  estoque_minimo      Int       @default(0)
  estoque_maximo      Int?
  valor               Decimal?  @db.Decimal(15, 2)
  observacoes         String?   @db.Text
  status_ativo        Boolean   @default(true)
  data_criacao        DateTime  @default(now())
  data_atualizacao    DateTime  @updatedAt
  
  empresa             Empresa              @relation(fields: [id_empresa], references: [id_empresa], onDelete: Cascade)
  categoria           CategoriasProdutos?  @relation(fields: [id_categoria], references: [id_categoria], onDelete: SetNull)
  movimentacoes       MovimentacaoEstoque[]
  tickets             Ticket[]

  @@map("estoque_produtos")
}

model MovimentacaoEstoque {
  id_mov_estoque   Int       @id @default(autoincrement())
  id_produto       Int
  id_usuario       Int
  id_departamento  Int?
  tipo_mov         String    @db.VarChar(50)
  quantidade       Int
  data_mov         DateTime  @default(now())
  motivo           String?   @db.VarChar(500)
  comprovante      String?   @db.VarChar(500)
  observacoes      String?   @db.Text
  saldo_anterior   Int?
  saldo_atual      Int?
  
  produto          EstoqueProduto @relation(fields: [id_produto], references: [id_produto], onDelete: Cascade)
  usuario          Usuario        @relation(fields: [id_usuario], references: [id_usuario], onDelete: Cascade)
  departamento     Departamento?  @relation(fields: [id_departamento], references: [id_departamento], onDelete: SetNull)

  @@map("movimentacoes_estoque")
}

model BemPatrimonial {
  id_bem            Int       @id @default(autoincrement())
  id_empresa        Int
  id_departamento   Int?
  id_categoria      Int?
  descricao         String    @db.VarChar(500)
  numero_serie      String?   @db.VarChar(255)
  localizacao_atual String?   @db.VarChar(500)
  status            String?   @db.VarChar(50)
  observacoes       String?   @db.Text
  data_criacao      DateTime  @default(now())
  data_atualizacao  DateTime  @updatedAt
  
  empresa           Empresa              @relation(fields: [id_empresa], references: [id_empresa], onDelete: Cascade)
  departamento      Departamento?        @relation(fields: [id_departamento], references: [id_departamento], onDelete: SetNull)
  categoria         CategoriasProdutos?  @relation(fields: [id_categoria], references: [id_categoria], onDelete: SetNull)
  movimentacoes     MovimentacaoBem[]
  depreciacoes      DepreciacaoBem[]

  @@map("bens_patrimoniais")
}

model MovimentacaoBem {
  id_movimentacao      Int       @id @default(autoincrement())
  id_bem               Int
  id_usuario           Int
  tipo_movimentacao    String    @db.VarChar(50)
  data_movimentacao    DateTime  @default(now())
  observacoes          String?   @db.Text
  comprovante          String?   @db.VarChar(500)
  status_movimentacao  String?   @db.VarChar(50)
  
  bem                  BemPatrimonial @relation(fields: [id_bem], references: [id_bem], onDelete: Cascade)
  usuario              Usuario        @relation(fields: [id_usuario], references: [id_usuario], onDelete: Cascade)

  @@map("movimentacoes_bens")
}

model DepreciacaoBem {
  id_depreciacao        Int       @id @default(autoincrement())
  id_bem                Int
  mes_ano_referencia    DateTime  @db.Date
  valor_depreciacao_mes Decimal?  @db.Decimal(15, 2)
  valor_acumulado       Decimal?  @db.Decimal(15, 2)
  valor_contabil        Decimal?  @db.Decimal(15, 2)
  data_calculo          DateTime  @default(now())
  
  bem                   BemPatrimonial @relation(fields: [id_bem], references: [id_bem], onDelete: Cascade)

  @@map("depreciacao_bens")
}

model NotaFiscal {
  id_nf             Int       @id @default(autoincrement())
  id_empresa        Int
  numero_nf         String    @db.VarChar(255)
  serie             String?   @db.VarChar(50)
  tipo_nf           String    @db.VarChar(50)
  valor_total       Decimal?  @db.Decimal(15, 2)
  xml               String?   @db.Text
  observacoes       String?   @db.Text
  fornecedor_cnpj   String?   @db.VarChar(18)
  fornecedor_nome   String?   @db.VarChar(500)
  data_criacao      DateTime  @default(now())
  data_atualizacao  DateTime?
  
  empresa           Empresa   @relation(fields: [id_empresa], references: [id_empresa], onDelete: Cascade)

  @@map("notas_fiscais")
}

model Ticket {
  id_ticket                Int       @id @default(autoincrement())
  id_empresa               Int
  id_usuario_solicitante   Int
  id_setor_solicitante     Int?
  id_categoria_produto     Int?
  id_produto               Int?
  quantidade               Int       @default(1)
  tipo_ticket              String?   @db.VarChar(50)
  titulo                   String    @db.VarChar(500)
  descricao                String?   @db.Text
  prioridade               String?   @db.VarChar(50)
  status_ticket            String    @db.VarChar(50)
  data_abertura            DateTime  @default(now())
  data_limite              DateTime? @db.Date
  data_conclusao           DateTime?
  id_usuario_responsavel   Int?
  observacoes_resolucao    String?   @db.Text
  
  empresa                  Empresa             @relation(fields: [id_empresa], references: [id_empresa], onDelete: Cascade)
  solicitante              Usuario             @relation("TicketSolicitante", fields: [id_usuario_solicitante], references: [id_usuario], onDelete: Cascade)
  setor                    Departamento?       @relation(fields: [id_setor_solicitante], references: [id_departamento], onDelete: SetNull)
  categoria                CategoriasProdutos? @relation(fields: [id_categoria_produto], references: [id_categoria], onDelete: SetNull)
  produto                  EstoqueProduto?     @relation(fields: [id_produto], references: [id_produto], onDelete: SetNull)
  responsavel              Usuario?            @relation("TicketResponsavel", fields: [id_usuario_responsavel], references: [id_usuario], onDelete: SetNull)

  @@map("tickets")
}

model Relatorio {
  id_relatorio        Int       @id @default(autoincrement())
  id_empresa          Int
  id_usuario_gerador  Int
  tipo_relatorio      String    @db.VarChar(100)
  nome_relatorio      String    @db.VarChar(255)
  parametros          Json?
  arquivo_path        String?   @db.VarChar(500)
  data_geracao        DateTime  @default(now())
  status_geracao      String?   @db.VarChar(50)
  
  empresa             Empresa   @relation(fields: [id_empresa], references: [id_empresa], onDelete: Cascade)
  usuario             Usuario   @relation(fields: [id_usuario_gerador], references: [id_usuario], onDelete: Cascade)

  @@map("relatorios")
}

model LogAuditoria {
  id_log           Int       @id @default(autoincrement())
  id_empresa       Int
  id_usuario       Int?
  modulo           String    @db.VarChar(100)
  acao             String    @db.VarChar(100)
  descricao        String?   @db.Text
  ip_address       String?   @db.VarChar(45)
  user_agent       String?   @db.Text
  data_hora        DateTime  @default(now())
  dados_anteriores Json?
  dados_novos      Json?
  
  empresa          Empresa   @relation(fields: [id_empresa], references: [id_empresa], onDelete: Cascade)
  usuario          Usuario?  @relation(fields: [id_usuario], references: [id_usuario], onDelete: SetNull)

  @@map("logs_auditoria")
}
\`\`\`

## Endpoints Principais (40+)

### Autenticação
- **POST /api/auth/login** - Login com email/ID + senha, retorna JWT + refresh token
- **POST /api/auth/refresh** - Renovar access token usando refresh token
- **POST /api/auth/logout** - Invalidar refresh token
- **GET /api/auth/me** - Retornar dados do usuário autenticado

### Empresas
- **GET /api/empresas** - Listar todas empresas (admin only)
- **GET /api/empresas/:id** - Buscar empresa por ID
- **POST /api/empresas** - Criar nova empresa (admin only)
- **PUT /api/empresas/:id** - Atualizar empresa (admin only)
- **DELETE /api/empresas/:id** - Deletar empresa (admin only)

### Usuários
- **GET /api/usuarios** - Listar usuários da empresa do usuário logado
- **GET /api/usuarios/:id** - Buscar usuário por ID
- **POST /api/usuarios** - Criar novo usuário (admin/manager)
- **PUT /api/usuarios/:id** - Atualizar usuário (admin/manager, não pode alterar próprio cargo)
- **DELETE /api/usuarios/:id** - Deletar usuário (admin only)
- **GET /api/usuarios/me/permissoes** - Verificar permissões do usuário logado

### Permissões
- **GET /api/permissoes** - Listar todas permissões
- **GET /api/permissoes/:id** - Buscar permissão específica
- **POST /api/permissoes** - Criar nova permissão (admin only)
- **PUT /api/permissoes/:id** - Atualizar permissão (admin only)
- **DELETE /api/permissoes/:id** - Deletar permissão (admin only)

### Cargos
- **GET /api/cargos** - Listar cargos da empresa
- **POST /api/cargos** - Criar cargo (admin only)
- **PUT /api/cargos/:id** - Atualizar cargo (admin only)
- **DELETE /api/cargos/:id** - Deletar cargo (admin only)

### Departamentos
- **GET /api/departamentos** - Listar departamentos da empresa
- **POST /api/departamentos** - Criar departamento (admin only)
- **PUT /api/departamentos/:id** - Atualizar departamento (admin only)
- **DELETE /api/departamentos/:id** - Deletar departamento (admin only)

### Produtos/Estoque
- **GET /api/produtos** - Listar produtos da empresa
- **GET /api/produtos/:id** - Buscar produto por ID
- **GET /api/produtos/categoria/:id** - Buscar produtos por categoria
- **POST /api/produtos** - Criar produto
- **PUT /api/produtos/:id** - Atualizar produto
- **DELETE /api/produtos/:id** - Deletar produto
- **GET /api/produtos/alertas** - Produtos com estoque baixo/crítico

### Categorias
- **GET /api/categorias** - Listar categorias da empresa
- **POST /api/categorias** - Criar categoria
- **PUT /api/categorias/:id** - Atualizar categoria
- **DELETE /api/categorias/:id** - Deletar categoria

### Movimentações de Estoque
- **GET /api/movimentacoes** - Listar movimentações da empresa
- **POST /api/movimentacoes** - Criar movimentação (entrada/saída com validação)
- **GET /api/movimentacoes/produto/:id** - Movimentações por produto
- **GET /api/movimentacoes/usuario/:id** - Movimentações por usuário

### Bens Patrimoniais
- **GET /api/bens** - Listar bens patrimoniais
- **GET /api/bens/:id** - Buscar bem específico
- **POST /api/bens** - Criar bem patrimonial
- **PUT /api/bens/:id** - Atualizar bem
- **DELETE /api/bens/:id** - Deletar bem

### Notas Fiscais
- **GET /api/notas** - Listar notas fiscais da empresa
- **GET /api/notas/:id** - Buscar nota específica
- **GET /api/notas/:id/xml** - Download do XML da nota
- **POST /api/notas/upload** - Upload de XML (parse e salvar)
- **PUT /api/notas/:id** - Atualizar nota
- **DELETE /api/notas/:id** - Deletar nota

### Tickets/Requisições de Patrimônio
- **GET /api/tickets** - Listar tickets (filtrar por usuário se role=user)
- **GET /api/tickets/:id** - Buscar ticket específico
- **POST /api/tickets** - Criar novo ticket/requisição
- **PUT /api/tickets/:id** - Atualizar ticket (status, observações)
- **PUT /api/tickets/:id/aprovar** - Aprovar requisição (admin/manager only)
- **PUT /api/tickets/:id/rejeitar** - Rejeitar requisição (admin/manager only)
- **DELETE /api/tickets/:id** - Deletar ticket

### Relatórios
- **GET /api/relatorios** - Listar relatórios gerados
- **POST /api/relatorios/gerar** - Gerar novo relatório (JSON)
- **GET /api/relatorios/:id/download** - Download do relatório

### Logs de Auditoria
- **GET /api/logs** - Listar logs de auditoria (admin/manager only)
- **GET /api/logs/usuario/:id** - Logs de um usuário específico
- **GET /api/logs/modulo/:modulo** - Logs de um módulo específico

### Dashboard/Estatísticas
- **GET /api/dashboard/stats** - Estatísticas gerais da empresa

## Regras de Negócio Essenciais

### 1. Autenticação e Autorização
- Login aceita **email** OU **id_usuario** (número convertido para string)
- Hash de senha com bcrypt (salt rounds: 10)
- JWT access token expira em 8 horas
- Refresh token expira em 7 dias
- Registrar `ultimo_login` automaticamente ao fazer login
- Incluir `id_empresa`, `id_permissao`, `role` no payload do JWT

### 2. Controle de Permissões por Cargo
**Admin (nivel_acesso: 1)**:
- Acesso total ao sistema
- Pode gerenciar tudo (usuários, empresas, patrimônio, estoque, fiscal)
- Pode aprovar/rejeitar requisições
- Pode gerar todos os relatórios

**Gerente (nivel_acesso: 2)**:
- Pode gerenciar patrimônio e estoque
- Pode aprovar/rejeitar requisições
- Pode gerar relatórios
- NÃO pode gerenciar usuários, empresas ou fiscal

**Usuário (nivel_acesso: 3)**:
- Pode criar requisições de patrimônio
- Pode visualizar relatórios básicos
- Pode visualizar estoque (somente leitura)
- NÃO pode aprovar requisições
- NÃO pode gerenciar nada

**IMPORTANTE**: 
\`\`\`typescript
// Validar que usuário NÃO pode alterar próprio cargo
if (req.user.id_usuario === parseInt(userId) && req.body.id_cargo) {
  return res.status(403).json({
    success: false,
    error: "Você não pode alterar seu próprio cargo"
  })
}
\`\`\`

### 3. Multi-Empresa
- Usuário pertence a UMA empresa (`id_empresa`)
- **SEMPRE** filtrar dados pela empresa do usuário logado:
\`\`\`typescript
where: {
  id_empresa: req.user.id_empresa
}
\`\`\`
- Usuários só veem e gerenciam dados da própria empresa
- Exceção: Admin pode ver todas empresas em `/api/empresas`

### 4. Validação de Estoque
- **Antes de saída**: Validar se `quantidade_estoque >= quantidade_saida`
- Recalcular `saldo_anterior` e `saldo_atual` em cada movimentação
- **Criar notificação automática** quando `quantidade_estoque < estoque_minimo`
- Atualizar `data_atualizacao` do produto após movimentação

### 5. Requisições de Patrimônio (Tickets)
- Estados válidos: `aberto` → `em_andamento` → `aprovado`/`rejeitado` → `concluido`
- Apenas **admin e gerente** podem aprovar/rejeitar
- Ao criar requisição:
  - Validar se `id_categoria_produto` existe
  - Validar se `id_produto` pertence à categoria selecionada
  - Validar se há estoque suficiente (se aplicável)
- Ao aprovar:
  - Criar movimentação de saída automática
  - Atualizar estoque do produto
  - Registrar log de auditoria
- Usuário comum só pode ver SUAS próprias requisições

### 6. Upload e Parse de XML (Notas Fiscais)
- Aceitar upload de arquivos `.xml`
- Fazer parse do XML para extrair:
  - `numero_nf`, `serie`, `tipo_nf`
  - `fornecedor_nome`, `fornecedor_cnpj`
  - `valor_total`, `data_emissao`
- Salvar XML completo na coluna `xml` (TEXT)
- Permitir download posterior do XML original

### 7. Geração de Relatórios
- Tipos: `inventory`, `fiscal`, `users`, `movements`
- Gerar JSON com dados formatados
- Salvar referência em tabela `relatorios`
- Incluir:
  - Sumário (totais, médias)
  - Dados detalhados
  - Período, empresa, usuário gerador
  - Timestamp de geração

### 8. Logs de Auditoria
Registrar logs em operações críticas:
- Create/Update/Delete de: usuários, produtos, empresas, categorias
- Aprovação/Rejeição de requisições
- Movimentações de estoque (entrada/saída)
- Upload de notas fiscais
- Geração de relatórios

Incluir em cada log:
- `id_empresa`, `id_usuario`
- `modulo` (ex: "usuarios", "produtos")
- `acao` (ex: "create", "update", "delete", "approve")
- `ip_address`, `user_agent`
- `dados_anteriores` (JSON), `dados_novos` (JSON)

## Exemplos de Validação com Zod

\`\`\`typescript
import { z } from 'zod'

// Login
const loginSchema = z.object({
  identifier: z.string().min(1, "ID ou email obrigatório"),
  senha_usuario: z.string().min(6, "Senha deve ter no mínimo 6 caracteres")
})

// Produto
const produtoSchema = z.object({
  codigo: z.string().min(1, "Código (SKU) obrigatório"),
  descricao: z.string().min(3, "Descrição deve ter no mínimo 3 caracteres"),
  quantidade_estoque: z.number().int().min(0, "Estoque não pode ser negativo"),
  estoque_minimo: z.number().int().min(0, "Estoque mínimo não pode ser negativo"),
  id_categoria: z.number().int().positive().optional(),
  valor: z.number().positive().optional()
})

// Usuário
const usuarioSchema = z.object({
  nome: z.string().min(3, "Nome deve ter no mínimo 3 caracteres"),
  email: z.string().email("Email inválido"),
  senha_usuario: z.string().min(6, "Senha deve ter no mínimo 6 caracteres"),
  telefone: z.string().optional(),
  id_permissao: z.number().int().positive("Permissão obrigatória"),
  id_empresa: z.number().int().positive("Empresa obrigatória")
})

// Movimentação
const movimentacaoSchema = z.object({
  id_produto: z.number().int().positive(),
  tipo_mov: z.enum(["Entrada", "Saida"]),
  quantidade: z.number().int().positive("Quantidade deve ser maior que zero"),
  motivo: z.string().optional(),
  observacoes: z.string().optional()
})

// Ticket/Requisição
const ticketSchema = z.object({
  titulo: z.string().min(5, "Título deve ter no mínimo 5 caracteres"),
  descricao: z.string().optional(),
  tipo_ticket: z.enum(["Requisicao", "Transferencia", "Manutencao", "Descarte"]),
  id_categoria_produto: z.number().int().positive().optional(),
  id_produto: z.number().int().positive().optional(),
  quantidade: z.number().int().positive().default(1),
  prioridade: z.enum(["baixa", "media", "alta", "urgente"]),
})

// Nota Fiscal (upload)
const notaFiscalSchema = z.object({
  numero_nf: z.string().min(1),
  serie: z.string().optional(),
  tipo_nf: z.string(),
  valor_total: z.number().positive().optional(),
  fornecedor_nome: z.string().optional(),
  fornecedor_cnpj: z.string().optional()
})
\`\`\`

## Middleware de Autenticação e Autorização

\`\`\`typescript
import jwt from 'jsonwebtoken'
import { Request, Response, NextFunction } from 'express'

interface JWTPayload {
  id_usuario: number
  id_empresa: number
  id_permissao: number
  email: string
  role: string
}

export const authenticateToken = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization']
  const token = authHeader && authHeader.split(' ')[1]
  
  if (!token) {
    return res.status(401).json({ success: false, error: 'Token não fornecido' })
  }
  
  jwt.verify(token, process.env.JWT_SECRET!, (err, decoded) => {
    if (err) {
      return res.status(403).json({ success: false, error: 'Token inválido ou expirado' })
    }
    req.user = decoded as JWTPayload
    next()
  })
}

export const requireRole = (...roles: string[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ success: false, error: 'Não autenticado' })
    }
    
    const user = await prisma.usuario.findUnique({
      where: { id_usuario: req.user.id_usuario },
      include: { permissao: true }
    })
    
    if (!user) {
      return res.status(404).json({ success: false, error: 'Usuário não encontrado' })
    }
    
    // Map permission level to role
    const roleMap: Record<number, string> = {
      1: 'admin',
      2: 'manager',
      3: 'user'
    }
    
    const userRole = roleMap[user.permissao.nivel_acesso]
    
    if (!roles.includes(userRole)) {
      return res.status(403).json({ 
        success: false, 
        error: 'Você não tem permissão para acessar este recurso' 
      })
    }
    
    next()
  })
}

export const requirePermission = (permission: keyof Permissao) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    const user = await prisma.usuario.findUnique({
      where: { id_usuario: req.user.id_usuario },
      include: { permissao: true }
    })
    
    if (!user || !user.permissao[permission]) {
      return res.status(403).json({ 
        success: false, 
        error: `Permissão ${permission} necessária` 
      })
    }
    
    next()
  })
}

// Log de auditoria automático
export const auditLog = (modulo: string, acao: string) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    const originalJson = res.json.bind(res)
    
    res.json = (body: any) => {
      // Log only on success
      if (body.success !== false) {
        prisma.logAuditoria.create({
          data: {
            id_empresa: req.user.id_empresa,
            id_usuario: req.user.id_usuario,
            modulo,
            acao,
            descricao: `${acao} em ${modulo}`,
            ip_address: req.ip,
            user_agent: req.get('user-agent'),
            dados_novos: body.data || {}
          }
        }).catch(console.error)
      }
      
      return originalJson(body)
    }
    
    next()
  })
}
\`\`\`

## Exemplo de Rota Completa (Produtos)

\`\`\`typescript
import express from 'express'
import { z } from 'zod'
import { authenticateToken, requireRole, auditLog } from '../middleware/auth'
import prisma from '../prisma'

const router = express.Router()

// GET /api/produtos - Listar produtos da empresa
router.get('/', authenticateToken, async (req, res) => {
  try {
    const produtos = await prisma.estoqueProduto.findMany({
      where: {
        id_empresa: req.user.id_empresa,
        status_ativo: true
      },
      include: {
        categoria: true
      },
      orderBy: { descricao: 'asc' }
    })
    
    res.json({ success: true, data: produtos })
  } catch (error) {
    res.status(500).json({ success: false, error: 'Erro ao buscar produtos' })
  }
})

// GET /api/produtos/categoria/:id - Produtos por categoria
router.get('/categoria/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params
    
    const produtos = await prisma.estoqueProduto.findMany({
      where: {
        id_empresa: req.user.id_empresa,
        id_categoria: parseInt(id),
        status_ativo: true
      }
    })
    
    res.json({ success: true, data: produtos })
  } catch (error) {
    res.status(500).json({ success: false, error: 'Erro ao buscar produtos' })
  }
})

// POST /api/produtos - Criar produto
router.post('/', 
  authenticateToken, 
  requireRole('admin', 'manager'),
  auditLog('produtos', 'create'),
  async (req, res) => {
    try {
      const schema = z.object({
        codigo: z.string().min(1),
        descricao: z.string().min(3),
        quantidade_estoque: z.number().int().min(0),
        estoque_minimo: z.number().int().min(0),
        estoque_maximo: z.number().int().optional(),
        id_categoria: z.number().int().positive().optional(),
        valor: z.number().positive().optional(),
        observacoes: z.string().optional()
      })
      
      const data = schema.parse(req.body)
      
      const produto = await prisma.estoqueProduto.create({
        data: {
          ...data,
          id_empresa: req.user.id_empresa
        },
        include: { categoria: true }
      })
      
      res.json({ success: true, data: produto })
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ success: false, error: error.errors })
      }
      res.status(500).json({ success: false, error: 'Erro ao criar produto' })
    }
  }
)

// PUT /api/produtos/:id - Atualizar produto
router.put('/:id',
  authenticateToken,
  requireRole('admin', 'manager'),
  auditLog('produtos', 'update'),
  async (req, res) => {
    try {
      const { id } = req.params
      
      const produto = await prisma.estoqueProduto.update({
        where: {
          id_produto: parseInt(id),
          id_empresa: req.user.id_empresa
        },
        data: req.body
      })
      
      res.json({ success: true, data: produto })
    } catch (error) {
      res.status(500).json({ success: false, error: 'Erro ao atualizar produto' })
    }
  }
)

export default router
\`\`\`

## Padrão de Resposta

### Sucesso
\`\`\`json
{
  "success": true,
  "data": { /* dados */ },
  "message": "Operação realizada com sucesso"
}
\`\`\`

### Erro
\`\`\`json
{
  "success": false,
  "error": "Mensagem de erro clara e descritiva",
  "details": { /* detalhes opcionais */ }
}
\`\`\`

## Variáveis de Ambiente (.env)

\`\`\`env
DATABASE_URL="postgresql://user:password@localhost:5432/workbox"
JWT_SECRET="your-super-secret-jwt-key-change-in-production"
JWT_REFRESH_SECRET="your-super-secret-refresh-key-change-in-production"
PORT=3001
NODE_ENV=development
CORS_ORIGIN="http://localhost:3000"
\`\`\`

## Comandos de Setup

\`\`\`bash
# Instalar dependências principais
npm install express prisma @prisma/client bcrypt jsonwebtoken zod cors helmet dotenv multer xml2js

# Instalar dev dependencies
npm install -D typescript @types/node @types/express @types/bcrypt @types/jsonwebtoken @types/cors @types/multer @types/xml2js ts-node nodemon prisma

# Inicializar TypeScript
npx tsc --init

# Inicializar Prisma
npx prisma init

# Aplicar schema ao banco
npx prisma migrate dev --name init

# Gerar Prisma Client
npx prisma generate

# Criar seeds
npx prisma db seed

# Rodar em desenvolvimento
npm run dev
\`\`\`

## package.json Scripts

\`\`\`json
{
  "scripts": {
    "dev": "nodemon src/server.ts",
    "build": "tsc",
    "start": "node dist/server.js",
    "prisma:generate": "prisma generate",
    "prisma:migrate": "prisma migrate dev",
    "prisma:studio": "prisma studio",
    "prisma:seed": "ts-node prisma/seed.ts"
  }
}
\`\`\`

## Seeds Iniciais (prisma/seed.ts)

\`\`\`typescript
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcrypt'

const prisma = new PrismaClient()

async function main() {
  // Criar empresa padrão
  const empresa = await prisma.empresa.upsert({
    where: { cnpj: '12.345.678/0001-90' },
    update: {},
    create: {
      nome_empresa: 'Empresa Padrão',
      cnpj: '12.345.678/0001-90',
      email_empresarial: 'contato@empresapadrao.com',
      telefone: '(11) 1234-5678',
      estado: 'SP',
      cidade: 'São Paulo',
      cep: '01234-567',
      bairro: 'Centro',
      endereco: 'Rua Principal',
      numero: '100'
    }
  })

  // Criar permissões
  const permissoes = await Promise.all([
    prisma.permissao.upsert({
      where: { id_permissao: 1 },
      update: {},
      create: {
        nome_permissao: 'Administrador',
        descricao: 'Acesso total ao sistema',
        nivel_acesso: 1,
        pode_gerenciar_usuarios: true,
        pode_gerenciar_empresas: true,
        pode_gerenciar_patrimonio: true,
        pode_gerenciar_estoque: true,
        pode_gerenciar_fiscal: true,
        pode_gerar_relatorios: true
      }
    }),
    prisma.permissao.upsert({
      where: { id_permissao: 2 },
      update: {},
      create: {
        nome_permissao: 'Gerente',
        descricao: 'Acesso gerencial',
        nivel_acesso: 2,
        pode_gerenciar_patrimonio: true,
        pode_gerenciar_estoque: true,
        pode_gerar_relatorios: true
      }
    }),
    prisma.permissao.upsert({
      where: { id_permissao: 3 },
      update: {},
      create: {
        nome_permissao: 'Usuário',
        descricao: 'Acesso básico',
        nivel_acesso: 3
      }
    })
  ])

  // Criar departamentos
  const deptTI = await prisma.departamento.create({
    data: {
      id_empresa: empresa.id_empresa,
      nome_departamento: 'TI',
      descricao: 'Departamento de Tecnologia da Informação'
    }
  })

  const deptEstoque = await prisma.departamento.create({
    data: {
      id_empresa: empresa.id_empresa,
      nome_departamento: 'Estoque',
      descricao: 'Departamento de Controle de Estoque'
    }
  })

  // Criar categorias
  await Promise.all([
    prisma.categoriasProdutos.create({
      data: {
        id_empresa: empresa.id_empresa,
        nome_categoria: 'Eletrônicos',
        descricao: 'Equipamentos eletrônicos',
        tipo_categoria: 'Patrimonio'
      }
    }),
    prisma.categoriasProdutos.create({
      data: {
        id_empresa: empresa.id_empresa,
        nome_categoria: 'Escritório',
        descricao: 'Material de escritório',
        tipo_categoria: 'Estoque'
      }
    }),
    prisma.categoriasProdutos.create({
      data: {
        id_empresa: empresa.id_empresa,
        nome_categoria: 'Consumíveis',
        descricao: 'Itens de consumo',
        tipo_categoria: 'Consumo'
      }
    })
  ])

  // Criar usuário admin
  const hashedPassword = await bcrypt.hash('admin123', 10)
  await prisma.usuario.create({
    data: {
      id_empresa: empresa.id_empresa,
      id_permissao: 1,
      nome: 'Administrador',
      email: 'admin@workbox.com',
      senha_usuario: hashedPassword,
      telefone: '(11) 98765-4321'
    }
  })

  console.log('Seeding completo!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
\`\`\`

## Requisitos Finais de Implementação

1. **TypeScript** em 100% do código
2. **Tratamento de erros** global com middleware
3. **Validação com Zod** em todas as rotas
4. **Logs de auditoria** automáticos em operações críticas
5. **Helmet** para segurança HTTP
6. **CORS** configurado para `http://localhost:3000`
7. **Rate limiting** (100 req/15min por IP) com `express-rate-limit`
8. **Hash de senhas** com bcrypt (salt: 10)
9. **Respostas padronizadas** (success/error)
10. **Refresh tokens** implementados
11. **Validação de permissões** em TODAS rotas protegidas
12. **Usuário NÃO pode alterar próprio cargo**
13. **Registrar IP e user agent** nos logs
14. **Transações Prisma** onde necessário (ex: movimentação de estoque)
15. **Filtrar dados por empresa** do usuário logado
16. **Parse de XML** para notas fiscais
17. **Download de XML** das notas fiscais
18. **Geração de relatórios** em JSON

## Estrutura de Pastas Recomendada

\`\`\`
workbox-backend/
├── src/
│   ├── routes/
│   │   ├── auth.ts
│   │   ├── empresas.ts
│   │   ├── usuarios.ts
│   │   ├── permissoes.ts
│   │   ├── cargos.ts
│   │   ├── departamentos.ts
│   │   ├── produtos.ts
│   │   ├── categorias.ts
│   │   ├── movimentacoes.ts
│   │   ├── bens.ts
│   │   ├── notas.ts
│   │   ├── tickets.ts
│   │   ├── relatorios.ts
│   │   ├── logs.ts
│   │   └── dashboard.ts
│   ├── middleware/
│   │   ├── auth.ts
│   │   ├── errorHandler.ts
│   │   └── rateLimiter.ts
│   ├── utils/
│   │   ├── xmlParser.ts
│   │   └── reportGenerator.ts
│   ├── prisma.ts
│   └── server.ts
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
├── .env
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
\`\`\`

## Conclusão

Este backend implementa um sistema completo de gestão de patrimônio e estoque com:
- Autenticação e autorização robustas
- Controle de permissões granular por cargo
- Multi-empresa com isolamento de dados
- Logs de auditoria completos
- Upload e parse de XML
- Geração de relatórios
- Validações em todas as camadas
- Segurança e boas práticas

Após implementar, teste todos os endpoints com Postman/Insomnia e integre com o frontend.
