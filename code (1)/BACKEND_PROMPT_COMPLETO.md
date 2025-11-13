# WorkBox Backend - Prompt Completo para IA

Crie um backend completo, profissional e production-ready em **Node.js + TypeScript + Express + PostgreSQL + Prisma** para o sistema WorkBox de gestão de patrimônio e estoque corporativo.

## Stack Tecnológica Obrigatória

\`\`\`json
{
  "runtime": "Node.js 20+",
  "language": "TypeScript 5+",
  "framework": "Express.js 4.18+",
  "orm": "Prisma 5+",
  "database": "PostgreSQL 15+",
  "auth": "JWT (jsonwebtoken + bcrypt)",
  "validation": "Zod",
  "security": "helmet, cors, express-rate-limit",
  "upload": "Multer",
  "xmlParser": "xml2js"
}
\`\`\`

## Estrutura de Pastas Obrigatória

\`\`\`
workbox-backend/
├── prisma/
│   ├── schema.prisma
│   ├── seed.ts
│   └── migrations/
├── src/
│   ├── config/
│   │   ├── database.ts
│   │   └── environment.ts
│   ├── controllers/
│   │   ├── authController.ts
│   │   ├── usuarioController.ts
│   │   ├── empresaController.ts
│   │   ├── produtoController.ts
│   │   ├── categoriaController.ts
│   │   ├── permissaoController.ts
│   │   ├── cargoController.ts
│   │   ├── departamentoController.ts
│   │   ├── movimentacaoController.ts
│   │   ├── notaFiscalController.ts
│   │   ├── ticketController.ts
│   │   ├── relatorioController.ts
│   │   ├── logController.ts
│   │   └── dashboardController.ts
│   ├── middleware/
│   │   ├── authMiddleware.ts
│   │   ├── permissionMiddleware.ts
│   │   ├── auditMiddleware.ts
│   │   ├── errorHandler.ts
│   │   ├── rateLimiter.ts
│   │   └── validateRequest.ts
│   ├── routes/
│   │   ├── index.ts
│   │   ├── authRoutes.ts
│   │   ├── usuarioRoutes.ts
│   │   ├── empresaRoutes.ts
│   │   ├── produtoRoutes.ts
│   │   ├── categoriaRoutes.ts
│   │   ├── permissaoRoutes.ts
│   │   ├── cargoRoutes.ts
│   │   ├── departamentoRoutes.ts
│   │   ├── movimentacaoRoutes.ts
│   │   ├── notaFiscalRoutes.ts
│   │   ├── ticketRoutes.ts
│   │   ├── relatorioRoutes.ts
│   │   ├── logRoutes.ts
│   │   └── dashboardRoutes.ts
│   ├── services/
│   │   ├── authService.ts
│   │   ├── usuarioService.ts
│   │   ├── empresaService.ts
│   │   ├── produtoService.ts
│   │   ├── categoriaService.ts
│   │   ├── permissaoService.ts
│   │   ├── cargoService.ts
│   │   ├── departamentoService.ts
│   │   ├── movimentacaoService.ts
│   │   ├── notaFiscalService.ts
│   │   ├── ticketService.ts
│   │   ├── relatorioService.ts
│   │   ├── logService.ts
│   │   ├── dashboardService.ts
│   │   ├── xmlParserService.ts
│   │   └── tokenService.ts
│   ├── utils/
│   │   ├── responseFormatter.ts
│   │   ├── xmlParser.ts
│   │   └── reportGenerator.ts
│   ├── types/
│   │   ├── express.d.ts
│   │   └── index.ts
│   └── server.ts
├── .env
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
\`\`\`

---

## SCHEMA PRISMA COMPLETO (prisma/schema.prisma)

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

---

## SCRIPT SQL COMPLETO COM TRIGGERS, FUNCTIONS, INDEXES E VIEWS

\`\`\`sql
-- WorkBox - Script SQL Completo
-- PostgreSQL 15+

BEGIN;

-- ============================================
-- CRIAÇÃO DAS TABELAS
-- ============================================

CREATE TABLE IF NOT EXISTS public.empresas (
    id_empresa SERIAL PRIMARY KEY,
    nome_empresa VARCHAR(255) NOT NULL,
    cnpj VARCHAR(18) NOT NULL UNIQUE,
    email_empresarial VARCHAR(255),
    telefone VARCHAR(20),
    cep VARCHAR(9),
    estado CHAR(2),
    cidade VARCHAR(100),
    bairro VARCHAR(100),
    endereco VARCHAR(100),
    numero VARCHAR(10),
    complemento VARCHAR(100),
    referencia VARCHAR(255),
    status_ativo BOOLEAN NOT NULL DEFAULT true,
    data_criacao TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    data_atualizacao TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS public.permissoes (
    id_permissao SERIAL PRIMARY KEY,
    nome_permissao VARCHAR(50) NOT NULL,
    descricao TEXT,
    nivel_acesso INTEGER NOT NULL,
    pode_gerenciar_usuarios BOOLEAN NOT NULL DEFAULT false,
    pode_gerenciar_empresas BOOLEAN NOT NULL DEFAULT false,
    pode_gerenciar_patrimonio BOOLEAN NOT NULL DEFAULT false,
    pode_gerenciar_estoque BOOLEAN NOT NULL DEFAULT false,
    pode_gerenciar_fiscal BOOLEAN NOT NULL DEFAULT false,
    pode_gerar_relatorios BOOLEAN NOT NULL DEFAULT false,
    data_criacao TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS public.departamentos (
    id_departamento SERIAL PRIMARY KEY,
    id_empresa INTEGER NOT NULL,
    nome_departamento VARCHAR(255) NOT NULL,
    descricao TEXT,
    responsavel VARCHAR(255),
    telefone VARCHAR(20),
    email VARCHAR(255),
    status_ativo BOOLEAN NOT NULL DEFAULT true,
    data_criacao TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    data_atualizacao TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_departamentos_empresa FOREIGN KEY (id_empresa)
        REFERENCES public.empresas (id_empresa) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS public.cargos (
    id_cargo SERIAL PRIMARY KEY,
    id_empresa INTEGER NOT NULL,
    id_departamento INTEGER NOT NULL,
    nome_cargo VARCHAR(100) NOT NULL,
    descricao TEXT,
    departamento VARCHAR(100),
    nivel_hierarquico INTEGER,
    status_ativo BOOLEAN NOT NULL DEFAULT true,
    data_criacao TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_cargos_empresa FOREIGN KEY (id_empresa)
        REFERENCES public.empresas (id_empresa) ON DELETE CASCADE,
    CONSTRAINT fk_cargos_departamento FOREIGN KEY (id_departamento)
        REFERENCES public.departamentos (id_departamento) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS public.usuarios (
    id_usuario SERIAL PRIMARY KEY,
    id_empresa INTEGER NOT NULL,
    id_cargo INTEGER,
    id_permissao INTEGER NOT NULL,
    nome VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    senha_usuario VARCHAR(255) NOT NULL,
    telefone VARCHAR(20),
    status_ativo BOOLEAN NOT NULL DEFAULT true,
    data_criacao TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    data_atualizacao TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    ultimo_login TIMESTAMP(3),
    CONSTRAINT fk_usuarios_empresa FOREIGN KEY (id_empresa)
        REFERENCES public.empresas (id_empresa) ON DELETE CASCADE,
    CONSTRAINT fk_usuarios_cargo FOREIGN KEY (id_cargo)
        REFERENCES public.cargos (id_cargo) ON DELETE SET NULL,
    CONSTRAINT fk_usuarios_permissao FOREIGN KEY (id_permissao)
        REFERENCES public.permissoes (id_permissao) ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS public.categorias_produtos (
    id_categoria SERIAL PRIMARY KEY,
    id_empresa INTEGER NOT NULL,
    nome_categoria VARCHAR(255) NOT NULL,
    descricao TEXT,
    tipo_categoria VARCHAR(50),
    vida_util_meses INTEGER,
    taxa_depreciacao NUMERIC(5, 2),
    status_ativo BOOLEAN NOT NULL DEFAULT true,
    data_criacao TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_categorias_empresa FOREIGN KEY (id_empresa)
        REFERENCES public.empresas (id_empresa) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS public.estoque_produtos (
    id_produto SERIAL PRIMARY KEY,
    id_empresa INTEGER NOT NULL,
    id_categoria INTEGER,
    codigo VARCHAR(255) NOT NULL,
    descricao VARCHAR(500) NOT NULL,
    quantidade_estoque INTEGER NOT NULL DEFAULT 0,
    estoque_minimo INTEGER NOT NULL DEFAULT 0,
    estoque_maximo INTEGER,
    valor NUMERIC(15, 2),
    observacoes TEXT,
    status_ativo BOOLEAN NOT NULL DEFAULT true,
    data_criacao TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    data_atualizacao TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_estoque_empresa FOREIGN KEY (id_empresa)
        REFERENCES public.empresas (id_empresa) ON DELETE CASCADE,
    CONSTRAINT fk_estoque_categoria FOREIGN KEY (id_categoria)
        REFERENCES public.categorias_produtos (id_categoria) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS public.movimentacoes_estoque (
    id_mov_estoque SERIAL PRIMARY KEY,
    id_produto INTEGER NOT NULL,
    id_usuario INTEGER NOT NULL,
    id_departamento INTEGER,
    tipo_mov VARCHAR(50) NOT NULL,
    quantidade INTEGER NOT NULL,
    data_mov TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    motivo VARCHAR(500),
    comprovante VARCHAR(500),
    observacoes TEXT,
    saldo_anterior INTEGER,
    saldo_atual INTEGER,
    CONSTRAINT fk_movest_produto FOREIGN KEY (id_produto)
        REFERENCES public.estoque_produtos (id_produto) ON DELETE CASCADE,
    CONSTRAINT fk_movest_usuario FOREIGN KEY (id_usuario)
        REFERENCES public.usuarios (id_usuario) ON DELETE CASCADE,
    CONSTRAINT fk_movest_departamento FOREIGN KEY (id_departamento)
        REFERENCES public.departamentos (id_departamento) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS public.bens_patrimoniais (
    id_bem SERIAL PRIMARY KEY,
    id_empresa INTEGER NOT NULL,
    id_departamento INTEGER,
    id_categoria INTEGER,
    descricao VARCHAR(500) NOT NULL,
    numero_serie VARCHAR(255),
    localizacao_atual VARCHAR(500),
    status VARCHAR(50),
    observacoes TEXT,
    data_criacao TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    data_atualizacao TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_bens_empresa FOREIGN KEY (id_empresa)
        REFERENCES public.empresas (id_empresa) ON DELETE CASCADE,
    CONSTRAINT fk_bens_departamento FOREIGN KEY (id_departamento)
        REFERENCES public.departamentos (id_departamento) ON DELETE SET NULL,
    CONSTRAINT fk_bens_categoria FOREIGN KEY (id_categoria)
        REFERENCES public.categorias_produtos (id_categoria) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS public.movimentacoes_bens (
    id_movimentacao SERIAL PRIMARY KEY,
    id_bem INTEGER NOT NULL,
    id_usuario INTEGER NOT NULL,
    tipo_movimentacao VARCHAR(50) NOT NULL,
    data_movimentacao TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    observacoes TEXT,
    comprovante VARCHAR(500),
    status_movimentacao VARCHAR(50),
    CONSTRAINT fk_movbem_bem FOREIGN KEY (id_bem)
        REFERENCES public.bens_patrimoniais (id_bem) ON DELETE CASCADE,
    CONSTRAINT fk_movbem_usuario FOREIGN KEY (id_usuario)
        REFERENCES public.usuarios (id_usuario) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS public.depreciacao_bens (
    id_depreciacao SERIAL PRIMARY KEY,
    id_bem INTEGER NOT NULL,
    mes_ano_referencia DATE NOT NULL,
    valor_depreciacao_mes NUMERIC(15, 2),
    valor_acumulado NUMERIC(15, 2),
    valor_contabil NUMERIC(15, 2),
    data_calculo TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_deprec_bem FOREIGN KEY (id_bem)
        REFERENCES public.bens_patrimoniais (id_bem) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS public.notas_fiscais (
    id_nf SERIAL PRIMARY KEY,
    id_empresa INTEGER NOT NULL,
    numero_nf VARCHAR(255) NOT NULL,
    serie VARCHAR(50),
    tipo_nf VARCHAR(50),
    valor_total NUMERIC(15, 2),
    xml TEXT,
    observacoes TEXT,
    fornecedor_cnpj VARCHAR(18),
    fornecedor_nome VARCHAR(500),
    data_criacao TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    data_atualizacao TIMESTAMP(3),
    CONSTRAINT fk_nf_empresa FOREIGN KEY (id_empresa)
        REFERENCES public.empresas (id_empresa) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS public.tickets (
    id_ticket SERIAL PRIMARY KEY,
    id_empresa INTEGER NOT NULL,
    id_usuario_solicitante INTEGER NOT NULL,
    id_setor_solicitante INTEGER,
    id_categoria_produto INTEGER,
    id_produto INTEGER,
    quantidade INTEGER DEFAULT 1,
    tipo_ticket VARCHAR(50),
    titulo VARCHAR(500) NOT NULL,
    descricao TEXT,
    prioridade VARCHAR(50),
    status_ticket VARCHAR(50),
    data_abertura TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    data_limite DATE,
    data_conclusao TIMESTAMP(3),
    id_usuario_responsavel INTEGER,
    observacoes_resolucao TEXT,
    CONSTRAINT fk_ticket_empresa FOREIGN KEY (id_empresa)
        REFERENCES public.empresas (id_empresa) ON DELETE CASCADE,
    CONSTRAINT fk_ticket_solicitante FOREIGN KEY (id_usuario_solicitante)
        REFERENCES public.usuarios (id_usuario) ON DELETE CASCADE,
    CONSTRAINT fk_ticket_setor FOREIGN KEY (id_setor_solicitante)
        REFERENCES public.departamentos (id_departamento) ON DELETE SET NULL,
    CONSTRAINT fk_ticket_categoria FOREIGN KEY (id_categoria_produto)
        REFERENCES public.categorias_produtos (id_categoria) ON DELETE SET NULL,
    CONSTRAINT fk_ticket_produto FOREIGN KEY (id_produto)
        REFERENCES public.estoque_produtos (id_produto) ON DELETE SET NULL,
    CONSTRAINT fk_ticket_responsavel FOREIGN KEY (id_usuario_responsavel)
        REFERENCES public.usuarios (id_usuario) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS public.relatorios (
    id_relatorio SERIAL PRIMARY KEY,
    id_empresa INTEGER NOT NULL,
    id_usuario_gerador INTEGER NOT NULL,
    tipo_relatorio VARCHAR(100) NOT NULL,
    nome_relatorio VARCHAR(255) NOT NULL,
    parametros JSONB,
    arquivo_path VARCHAR(500),
    data_geracao TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    status_geracao VARCHAR(50),
    CONSTRAINT fk_relatorio_empresa FOREIGN KEY (id_empresa)
        REFERENCES public.empresas (id_empresa) ON DELETE CASCADE,
    CONSTRAINT fk_relatorio_usuario FOREIGN KEY (id_usuario_gerador)
        REFERENCES public.usuarios (id_usuario) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS public.logs_auditoria (
    id_log SERIAL PRIMARY KEY,
    id_empresa INTEGER NOT NULL,
    id_usuario INTEGER,
    modulo VARCHAR(100) NOT NULL,
    acao VARCHAR(100) NOT NULL,
    descricao TEXT,
    ip_address VARCHAR(45),
    user_agent TEXT,
    data_hora TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    dados_anteriores JSONB,
    dados_novos JSONB,
    CONSTRAINT fk_log_empresa FOREIGN KEY (id_empresa)
        REFERENCES public.empresas (id_empresa) ON DELETE CASCADE,
    CONSTRAINT fk_log_usuario FOREIGN KEY (id_usuario)
        REFERENCES public.usuarios (id_usuario) ON DELETE SET NULL
);

-- ============================================
-- INDEXES PARA PERFORMANCE
-- ============================================

-- Empresas
CREATE INDEX idx_empresas_cnpj ON public.empresas(cnpj);
CREATE INDEX idx_empresas_status ON public.empresas(status_ativo);

-- Usuários
CREATE INDEX idx_usuarios_email ON public.usuarios(email);
CREATE INDEX idx_usuarios_empresa ON public.usuarios(id_empresa);
CREATE INDEX idx_usuarios_permissao ON public.usuarios(id_permissao);
CREATE INDEX idx_usuarios_status ON public.usuarios(status_ativo);

-- Produtos
CREATE INDEX idx_produtos_codigo ON public.estoque_produtos(codigo);
CREATE INDEX idx_produtos_empresa ON public.estoque_produtos(id_empresa);
CREATE INDEX idx_produtos_categoria ON public.estoque_produtos(id_categoria);
CREATE INDEX idx_produtos_status ON public.estoque_produtos(status_ativo);
CREATE INDEX idx_produtos_estoque ON public.estoque_produtos(quantidade_estoque);

-- Movimentações
CREATE INDEX idx_movest_produto ON public.movimentacoes_estoque(id_produto);
CREATE INDEX idx_movest_usuario ON public.movimentacoes_estoque(id_usuario);
CREATE INDEX idx_movest_data ON public.movimentacoes_estoque(data_mov DESC);
CREATE INDEX idx_movest_tipo ON public.movimentacoes_estoque(tipo_mov);

-- Tickets
CREATE INDEX idx_tickets_empresa ON public.tickets(id_empresa);
CREATE INDEX idx_tickets_solicitante ON public.tickets(id_usuario_solicitante);
CREATE INDEX idx_tickets_status ON public.tickets(status_ticket);
CREATE INDEX idx_tickets_prioridade ON public.tickets(prioridade);
CREATE INDEX idx_tickets_data ON public.tickets(data_abertura DESC);

-- Notas Fiscais
CREATE INDEX idx_nf_empresa ON public.notas_fiscais(id_empresa);
CREATE INDEX idx_nf_numero ON public.notas_fiscais(numero_nf);
CREATE INDEX idx_nf_data ON public.notas_fiscais(data_criacao DESC);

-- Logs
CREATE INDEX idx_logs_empresa ON public.logs_auditoria(id_empresa);
CREATE INDEX idx_logs_usuario ON public.logs_auditoria(id_usuario);
CREATE INDEX idx_logs_modulo ON public.logs_auditoria(modulo);
CREATE INDEX idx_logs_data ON public.logs_auditoria(data_hora DESC);

-- ============================================
-- TRIGGERS E FUNCTIONS
-- ============================================

-- Function para atualizar data_atualizacao automaticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.data_atualizacao = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers para atualização automática
CREATE TRIGGER trigger_empresas_updated_at
    BEFORE UPDATE ON public.empresas
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trigger_usuarios_updated_at
    BEFORE UPDATE ON public.usuarios
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trigger_produtos_updated_at
    BEFORE UPDATE ON public.estoque_produtos
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trigger_departamentos_updated_at
    BEFORE UPDATE ON public.departamentos
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trigger_bens_updated_at
    BEFORE UPDATE ON public.bens_patrimoniais
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Function para validar estoque antes de movimentação
CREATE OR REPLACE FUNCTION validar_movimentacao_estoque()
RETURNS TRIGGER AS $$
DECLARE
    estoque_atual INTEGER;
BEGIN
    -- Buscar estoque atual
    SELECT quantidade_estoque INTO estoque_atual
    FROM public.estoque_produtos
    WHERE id_produto = NEW.id_produto;

    -- Registrar saldo anterior
    NEW.saldo_anterior := estoque_atual;

    -- Se for saída, validar se há estoque suficiente
    IF NEW.tipo_mov = 'Saida' THEN
        IF estoque_atual < NEW.quantidade THEN
            RAISE EXCEPTION 'Estoque insuficiente. Disponível: %, Solicitado: %', estoque_atual, NEW.quantidade;
        END IF;
        NEW.saldo_atual := estoque_atual - NEW.quantidade;
    ELSIF NEW.tipo_mov = 'Entrada' THEN
        NEW.saldo_atual := estoque_atual + NEW.quantidade;
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_validar_movimentacao
    BEFORE INSERT ON public.movimentacoes_estoque
    FOR EACH ROW
    EXECUTE FUNCTION validar_movimentacao_estoque();

-- Function para atualizar estoque após movimentação
CREATE OR REPLACE FUNCTION atualizar_estoque_produto()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.tipo_mov = 'Entrada' THEN
        UPDATE public.estoque_produtos
        SET quantidade_estoque = quantidade_estoque + NEW.quantidade,
            data_atualizacao = CURRENT_TIMESTAMP
        WHERE id_produto = NEW.id_produto;
    ELSIF NEW.tipo_mov = 'Saida' THEN
        UPDATE public.estoque_produtos
        SET quantidade_estoque = quantidade_estoque - NEW.quantidade,
            data_atualizacao = CURRENT_TIMESTAMP
        WHERE id_produto = NEW.id_produto;
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_atualizar_estoque
    AFTER INSERT ON public.movimentacoes_estoque
    FOR EACH ROW
    EXECUTE FUNCTION atualizar_estoque_produto();

-- Function para prevenir exclusão de logs de auditoria
CREATE OR REPLACE FUNCTION prevenir_exclusao_logs()
RETURNS TRIGGER AS $$
BEGIN
    RAISE EXCEPTION 'Logs de auditoria não podem ser excluídos';
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_prevenir_exclusao_logs
    BEFORE DELETE ON public.logs_auditoria
    FOR EACH ROW
    EXECUTE FUNCTION prevenir_exclusao_logs();

-- Function para registrar último login
CREATE OR REPLACE FUNCTION registrar_ultimo_login(usuario_id INTEGER)
RETURNS VOID AS $$
BEGIN
    UPDATE public.usuarios
    SET ultimo_login = CURRENT_TIMESTAMP
    WHERE id_usuario = usuario_id;
END;
$$ LANGUAGE plpgsql;

-- ============================================
-- VIEWS ÚTEIS
-- ============================================

-- View de produtos com estoque crítico
CREATE OR REPLACE VIEW view_produtos_estoque_critico AS
SELECT 
    ep.id_produto,
    ep.codigo,
    ep.descricao,
    ep.quantidade_estoque,
    ep.estoque_minimo,
    cp.nome_categoria,
    e.nome_empresa,
    CASE 
        WHEN ep.quantidade_estoque = 0 THEN 'CRÍTICO'
        WHEN ep.quantidade_estoque < ep.estoque_minimo THEN 'BAIXO'
        ELSE 'NORMAL'
    END as status_estoque
FROM public.estoque_produtos ep
INNER JOIN public.empresas e ON ep.id_empresa = e.id_empresa
LEFT JOIN public.categorias_produtos cp ON ep.id_categoria = cp.id_categoria
WHERE ep.status_ativo = true
  AND ep.quantidade_estoque <= ep.estoque_minimo
ORDER BY ep.quantidade_estoque ASC;

-- View de tickets pendentes
CREATE OR REPLACE VIEW view_tickets_pendentes AS
SELECT 
    t.id_ticket,
    t.titulo,
    t.tipo_ticket,
    t.prioridade,
    t.status_ticket,
    t.data_abertura,
    u.nome as solicitante_nome,
    u.email as solicitante_email,
    e.nome_empresa,
    cp.nome_categoria,
    ep.descricao as produto_descricao,
    t.quantidade
FROM public.tickets t
INNER JOIN public.usuarios u ON t.id_usuario_solicitante = u.id_usuario
INNER JOIN public.empresas e ON t.id_empresa = e.id_empresa
LEFT JOIN public.categorias_produtos cp ON t.id_categoria_produto = cp.id_categoria
LEFT JOIN public.estoque_produtos ep ON t.id_produto = ep.id_produto
WHERE t.status_ticket IN ('aberto', 'em_andamento')
ORDER BY 
    CASE t.prioridade
        WHEN 'urgente' THEN 1
        WHEN 'alta' THEN 2
        WHEN 'media' THEN 3
        WHEN 'baixa' THEN 4
    END,
    t.data_abertura ASC;

-- View de movimentações recentes
CREATE OR REPLACE VIEW view_movimentacoes_recentes AS
SELECT 
    me.id_mov_estoque,
    me.tipo_mov,
    me.quantidade,
    me.data_mov,
    me.motivo,
    me.saldo_anterior,
    me.saldo_atual,
    ep.codigo as produto_codigo,
    ep.descricao as produto_descricao,
    u.nome as usuario_nome,
    e.nome_empresa
FROM public.movimentacoes_estoque me
INNER JOIN public.estoque_produtos ep ON me.id_produto = ep.id_produto
INNER JOIN public.usuarios u ON me.id_usuario = u.id_usuario
INNER JOIN public.empresas e ON ep.id_empresa = e.id_empresa
ORDER BY me.data_mov DESC
LIMIT 100;

-- View de usuários ativos por empresa
CREATE OR REPLACE VIEW view_usuarios_ativos AS
SELECT 
    u.id_usuario,
    u.nome,
    u.email,
    u.telefone,
    u.ultimo_login,
    e.nome_empresa,
    p.nome_permissao,
    p.nivel_acesso,
    c.nome_cargo,
    d.nome_departamento
FROM public.usuarios u
INNER JOIN public.empresas e ON u.id_empresa = e.id_empresa
INNER JOIN public.permissoes p ON u.id_permissao = p.id_permissao
LEFT JOIN public.cargos c ON u.id_cargo = c.id_cargo
LEFT JOIN public.departamentos d ON c.id_departamento = d.id_departamento
WHERE u.status_ativo = true
ORDER BY e.nome_empresa, u.nome;

-- ============================================
-- SEEDS INICIAIS
-- ============================================

-- Inserir empresa padrão
INSERT INTO public.empresas (nome_empresa, cnpj, email_empresarial, telefone, estado, cidade, cep, bairro, endereco, numero, status_ativo)
VALUES ('Empresa Padrão', '12.345.678/0001-90', 'contato@empresapadrao.com', '(11) 1234-5678', 'SP', 'São Paulo', '01234-567', 'Centro', 'Rua Principal', '100', true)
ON CONFLICT (cnpj) DO NOTHING;

-- Inserir permissões padrão
INSERT INTO public.permissoes (nome_permissao, descricao, nivel_acesso, pode_gerenciar_usuarios, pode_gerenciar_empresas, pode_gerenciar_patrimonio, pode_gerenciar_estoque, pode_gerenciar_fiscal, pode_gerar_relatorios)
VALUES 
    ('Administrador', 'Acesso total ao sistema', 1, true, true, true, true, true, true),
    ('Gerente', 'Acesso gerencial', 2, false, false, true, true, false, true),
    ('Usuário', 'Acesso básico', 3, false, false, false, false, false, false)
ON CONFLICT DO NOTHING;

-- Inserir departamentos padrão
INSERT INTO public.departamentos (id_empresa, nome_departamento, descricao, status_ativo)
SELECT 1, 'TI', 'Departamento de Tecnologia da Informação', true
WHERE EXISTS (SELECT 1 FROM public.empresas WHERE id_empresa = 1)
ON CONFLICT DO NOTHING;

INSERT INTO public.departamentos (id_empresa, nome_departamento, descricao, status_ativo)
SELECT 1, 'Estoque', 'Departamento de Controle de Estoque', true
WHERE EXISTS (SELECT 1 FROM public.empresas WHERE id_empresa = 1)
ON CONFLICT DO NOTHING;

-- Inserir categorias padrão
INSERT INTO public.categorias_produtos (id_empresa, nome_categoria, descricao, tipo_categoria, status_ativo)
SELECT 1, 'Eletrônicos', 'Equipamentos eletrônicos', 'Patrimonio', true
WHERE EXISTS (SELECT 1 FROM public.empresas WHERE id_empresa = 1)
ON CONFLICT DO NOTHING;

INSERT INTO public.categorias_produtos (id_empresa, nome_categoria, descricao, tipo_categoria, status_ativo)
SELECT 1, 'Escritório', 'Material de escritório', 'Estoque', true
WHERE EXISTS (SELECT 1 FROM public.empresas WHERE id_empresa = 1)
ON CONFLICT DO NOTHING;

INSERT INTO public.categorias_produtos (id_empresa, nome_categoria, descricao, tipo_categoria, status_ativo)
SELECT 1, 'Consumíveis', 'Itens de consumo', 'Consumo', true
WHERE EXISTS (SELECT 1 FROM public.empresas WHERE id_empresa = 1)
ON CONFLICT DO NOTHING;

-- Usuário admin padrão (senha: admin123 - hashed com bcrypt)
-- NOTA: O hash abaixo é um exemplo, você deve gerar o hash real com bcrypt no seed.ts
INSERT INTO public.usuarios (id_empresa, id_permissao, nome, email, senha_usuario, telefone, status_ativo)
SELECT 1, 1, 'Administrador', 'admin@workbox.com', '$2b$10$YourActualBcryptHashHere', '(11) 98765-4321', true
WHERE EXISTS (SELECT 1 FROM public.empresas WHERE id_empresa = 1)
  AND EXISTS (SELECT 1 FROM public.permissoes WHERE id_permissao = 1)
ON CONFLICT (email) DO NOTHING;

COMMIT;

-- ============================================
-- COMENTÁRIOS NAS COLUNAS
-- ============================================

COMMENT ON TABLE public.empresas IS 'Tabela de empresas cadastradas no sistema';
COMMENT ON TABLE public.permissoes IS 'Tabela de permissões e roles do sistema';
COMMENT ON TABLE public.usuarios IS 'Tabela de usuários do sistema';
COMMENT ON TABLE public.estoque_produtos IS 'Tabela de produtos em estoque';
COMMENT ON TABLE public.tickets IS 'Tabela de requisições de patrimônio e suporte';
COMMENT ON TABLE public.logs_auditoria IS 'Tabela de logs de auditoria (não pode ser deletada)';

COMMENT ON COLUMN public.empresas.referencia IS 'Ponto de referência para localização da empresa';
COMMENT ON COLUMN public.tickets.id_categoria_produto IS 'Categoria do produto solicitado';
COMMENT ON COLUMN public.tickets.id_produto IS 'Produto específico solicitado';
COMMENT ON COLUMN public.tickets.quantidade IS 'Quantidade solicitada do produto';
COMMENT ON COLUMN public.logs_auditoria.dados_anteriores IS 'Estado anterior do registro (JSON)';
COMMENT ON COLUMN public.logs_auditoria.dados_novos IS 'Novo estado do registro (JSON)';
\`\`\`

---

## REGRAS DE NEGÓCIO CRÍTICAS

### 1. AUTENTICAÇÃO E SEGURANÇA

\`\`\`typescript
// authService.ts - IMPLEMENTAÇÃO OBRIGATÓRIA

import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

export async function login(identifier: string, senha: string) {
  // Aceitar email OU id_usuario
  const user = await prisma.usuario.findFirst({
    where: {
      OR: [
        { email: identifier },
        { id_usuario: isNaN(Number(identifier)) ? undefined : Number(identifier) }
      ],
      status_ativo: true
    },
    include: {
      empresa: true,
      permissao: true,
      cargo: true
    }
  })

  if (!user) {
    throw new Error('Usuário não encontrado ou inativo')
  }

  const senhaValida = await bcrypt.compare(senha, user.senha_usuario)
  if (!senhaValida) {
    throw new Error('Senha inválida')
  }

  // Registrar último login
  await prisma.usuario.update({
    where: { id_usuario: user.id_usuario },
    data: { ultimo_login: new Date() }
  })

  // Gerar tokens
  const accessToken = jwt.sign(
    {
      id_usuario: user.id_usuario,
      id_empresa: user.id_empresa,
      id_permissao: user.id_permissao,
      email: user.email,
      role: getRoleFromPermission(user.permissao.nivel_acesso)
    },
    process.env.JWT_SECRET!,
    { expiresIn: '8h' }
  )

  const refreshToken = jwt.sign(
    { id_usuario: user.id_usuario },
    process.env.JWT_REFRESH_SECRET!,
    { expiresIn: '7d' }
  )

  return {
    success: true,
    data: {
      user: {
        id: user.id_usuario,
        nome: user.nome,
        email: user.email,
        empresa: user.empresa.nome_empresa,
        role: getRoleFromPermission(user.permissao.nivel_acesso),
        permissoes: user.permissao
      },
      accessToken,
      refreshToken
    }
  }
}

function getRoleFromPermission(nivel: number): string {
  const roles = { 1: 'admin', 2: 'manager', 3: 'user' }
  return roles[nivel as keyof typeof roles] || 'user'
}
\`\`\`

### 2. MIDDLEWARE DE PERMISSÕES

\`\`\`typescript
// permissionMiddleware.ts - IMPLEMENTAÇÃO OBRIGATÓRIA

import { Request, Response, NextFunction } from 'express'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export function requireRole(...roles: string[]) {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (!req.user) {
        return res.status(401).json({
          success: false,
          error: 'Não autenticado'
        })
      }

      const user = await prisma.usuario.findUnique({
        where: { id_usuario: req.user.id_usuario },
        include: { permissao: true }
      })

      if (!user) {
        return res.status(404).json({
          success: false,
          error: 'Usuário não encontrado'
        })
      }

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
    } catch (error) {
      return res.status(500).json({
        success: false,
        error: 'Erro ao verificar permissões'
      })
    }
  }
}

// Prevenir usuário de alterar próprio cargo
export async function preventSelfRoleChange(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const { id } = req.params
  const { id_cargo, id_permissao } = req.body

  if (
    req.user.id_usuario === parseInt(id) &&
    (id_cargo !== undefined || id_permissao !== undefined)
  ) {
    return res.status(403).json({
      success: false,
      error: 'Você não pode alterar seu próprio cargo ou permissão'
    })
  }

  next()
}
\`\`\`

### 3. FILTRO MULTI-EMPRESA AUTOMÁTICO

\`\`\`typescript
// Middleware para filtrar por empresa automaticamente
export function filterByCompany(req: Request, res: Response, next: NextFunction) {
  // Adicionar filtro de empresa em todas as queries
  req.companyFilter = {
    id_empresa: req.user.id_empresa
  }
  next()
}

// Exemplo de uso em controllers
export async function getProducts(req: Request, res: Response) {
  const products = await prisma.estoqueProduto.findMany({
    where: {
      id_empresa: req.user.id_empresa, // SEMPRE filtrar por empresa
      status_ativo: true
    },
    include: {
      categoria: true
    }
  })

  res.json({ success: true, data: products })
}
\`\`\`

### 4. VALIDAÇÃO DE ESTOQUE (CRÍTICO)

\`\`\`typescript
// movimentacaoService.ts - IMPLEMENTAÇÃO OBRIGATÓRIA

export async function createMovimentacao(data: any, userId: number, companyId: number) {
  return await prisma.$transaction(async (tx) => {
    // Buscar produto
    const produto = await tx.estoqueProduto.findFirst({
      where: {
        id_produto: data.id_produto,
        id_empresa: companyId
      }
    })

    if (!produto) {
      throw new Error('Produto não encontrado')
    }

    // Validar estoque se for saída
    if (data.tipo_mov === 'Saida') {
      if (produto.quantidade_estoque < data.quantidade) {
        throw new Error(
          `Estoque insuficiente. Disponível: ${produto.quantidade_estoque}, Solicitado: ${data.quantidade}`
        )
      }
    }

    // Criar movimentação
    const movimentacao = await tx.movimentacaoEstoque.create({
      data: {
        id_produto: data.id_produto,
        id_usuario: userId,
        id_departamento: data.id_departamento,
        tipo_mov: data.tipo_mov,
        quantidade: data.quantidade,
        motivo: data.motivo,
        observacoes: data.observacoes,
        saldo_anterior: produto.quantidade_estoque,
        saldo_atual:
          data.tipo_mov === 'Entrada'
            ? produto.quantidade_estoque + data.quantidade
            : produto.quantidade_estoque - data.quantidade
      }
    })

    // Atualizar estoque (triggers já fazem isso, mas garantir via transaction)
    const novoEstoque =
      data.tipo_mov === 'Entrada'
        ? produto.quantidade_estoque + data.quantidade
        : produto.quantidade_estoque - data.quantidade

    await tx.estoqueProduto.update({
      where: { id_produto: data.id_produto },
      data: { quantidade_estoque: novoEstoque }
    })

    // Verificar se ficou abaixo do mínimo e criar notificação
    if (novoEstoque < produto.estoque_minimo) {
      // Criar notificação/alerta
      await tx.logAuditoria.create({
        data: {
          id_empresa: companyId,
          id_usuario: userId,
          modulo: 'estoque',
          acao: 'alerta_estoque_baixo',
          descricao: `Produto ${produto.descricao} ficou com estoque baixo (${novoEstoque} unidades)`,
          dados_novos: { produto_id: produto.id_produto, estoque_atual: novoEstoque }
        }
      })
    }

    return movimentacao
  })
}
\`\`\`

### 5. APROVAÇÃO DE REQUISIÇÕES (TICKETS)

\`\`\`typescript
// ticketService.ts - IMPLEMENTAÇÃO OBRIGATÓRIA

export async function approveTicket(
  ticketId: number,
  userId: number,
  companyId: number,
  observacoes?: string
) {
  return await prisma.$transaction(async (tx) => {
    // Buscar ticket
    const ticket = await tx.ticket.findFirst({
      where: {
        id_ticket: ticketId,
        id_empresa: companyId
      },
      include: {
        produto: true,
        solicitante: true
      }
    })

    if (!ticket) {
      throw new Error('Requisição não encontrada')
    }

    if (ticket.status_ticket !== 'aberto' && ticket.status_ticket !== 'em_andamento') {
      throw new Error('Requisição já foi processada')
    }

    // Verificar permissão (apenas admin e manager)
    const user = await tx.usuario.findUnique({
      where: { id_usuario: userId },
      include: { permissao: true }
    })

    if (!user || user.permissao.nivel_acesso > 2) {
      throw new Error('Apenas administradores e gerentes podem aprovar requisições')
    }

    // Verificar estoque se houver produto
    if (ticket.id_produto && ticket.quantidade) {
      const produto = ticket.produto!
      if (produto.quantidade_estoque < ticket.quantidade) {
        throw new Error(
          `Estoque insuficiente para aprovação. Disponível: ${produto.quantidade_estoque}, Solicitado: ${ticket.quantidade}`
        )
      }

      // Criar movimentação de saída automática
      await tx.movimentacaoEstoque.create({
        data: {
          id_produto: ticket.id_produto,
          id_usuario: userId,
          tipo_mov: 'Saida',
          quantidade: ticket.quantidade,
          motivo: `Requisição aprovada: ${ticket.titulo}`,
          observacoes: `Ticket #${ticketId} - Solicitante: ${ticket.solicitante.nome}`,
          saldo_anterior: produto.quantidade_estoque,
          saldo_atual: produto.quantidade_estoque - ticket.quantidade
        }
      })

      // Atualizar estoque
      await tx.estoqueProduto.update({
        where: { id_produto: ticket.id_produto },
        data: {
          quantidade_estoque: produto.quantidade_estoque - ticket.quantidade
        }
      })
    }

    // Atualizar ticket
    const updatedTicket = await tx.ticket.update({
      where: { id_ticket: ticketId },
      data: {
        status_ticket: 'aprovado',
        id_usuario_responsavel: userId,
        observacoes_resolucao: observacoes,
        data_conclusao: new Date()
      }
    })

    // Log de auditoria
    await tx.logAuditoria.create({
      data: {
        id_empresa: companyId,
        id_usuario: userId,
        modulo: 'tickets',
        acao: 'aprovar',
        descricao: `Requisição #${ticketId} aprovada`,
        dados_anteriores: { status: ticket.status_ticket },
        dados_novos: { status: 'aprovado', responsavel: userId }
      }
    })

    return updatedTicket
  })
}

export async function rejectTicket(
  ticketId: number,
  userId: number,
  companyId: number,
  observacoes: string
) {
  // Validações similares...
  // Atualizar status para 'rejeitado'
  // Registrar log
}
\`\`\`

### 6. UPLOAD E PARSE DE XML

\`\`\`typescript
// xmlParserService.ts - IMPLEMENTAÇÃO OBRIGATÓRIA

import xml2js from 'xml2js'

export async function parseNFeXML(xmlContent: string) {
  const parser = new xml2js.Parser({ explicitArray: false })

  try {
    const result = await parser.parseStringPromise(xmlContent)

    // Navegação no XML NFe (estrutura padrão brasileira)
    const nfe = result.nfeProc || result.NFe
    const infNFe = nfe.NFe?.infNFe || nfe.infNFe
    const ide = infNFe.ide
    const emit = infNFe.emit
    const total = infNFe.total?.ICMSTot

    return {
      numero_nf: ide?.nNF || '',
      serie: ide?.serie || '',
      tipo_nf: 'NF-e',
      valor_total: total?.vNF ? parseFloat(total.vNF) : 0,
      fornecedor_nome: emit?.xNome || '',
      fornecedor_cnpj: emit?.CNPJ || emit?.CPF || '',
      data_emissao: ide?.dhEmi || ide?.dEmi || new Date().toISOString(),
      xml: xmlContent
    }
  } catch (error) {
    throw new Error('Erro ao fazer parse do XML: ' + error.message)
  }
}

// Controller para upload
export async function uploadNFeXML(req: Request, res: Response) {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        error: 'Arquivo XML não fornecido'
      })
    }

    const xmlContent = req.file.buffer.toString('utf-8')
    const parsedData = await parseNFeXML(xmlContent)

    const notaFiscal = await prisma.notaFiscal.create({
      data: {
        ...parsedData,
        id_empresa: req.user.id_empresa
      }
    })

    // Log de auditoria
    await prisma.logAuditoria.create({
      data: {
        id_empresa: req.user.id_empresa,
        id_usuario: req.user.id_usuario,
        modulo: 'notas_fiscais',
        acao: 'upload_xml',
        descricao: `Upload de NF-e ${parsedData.numero_nf}`,
        ip_address: req.ip,
        user_agent: req.get('user-agent'),
        dados_novos: { nf_id: notaFiscal.id_nf }
      }
    })

    res.json({ success: true, data: notaFiscal })
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Erro ao processar XML: ' + error.message
    })
  }
}

// Controller para download de XML
export async function downloadNFeXML(req: Request, res: Response) {
  try {
    const { id } = req.params

    const notaFiscal = await prisma.notaFiscal.findFirst({
      where: {
        id_nf: parseInt(id),
        id_empresa: req.user.id_empresa
      }
    })

    if (!notaFiscal || !notaFiscal.xml) {
      return res.status(404).json({
        success: false,
        error: 'Nota fiscal ou XML não encontrado'
      })
    }

    res.setHeader('Content-Type', 'text/xml')
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="NF-${notaFiscal.numero_nf}.xml"`
    )
    res.send(notaFiscal.xml)
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Erro ao baixar XML'
    })
  }
}
\`\`\`

### 7. GERAÇÃO DE RELATÓRIOS

\`\`\`typescript
// relatorioService.ts - IMPLEMENTAÇÃO OBRIGATÓRIA

export async function generateReport(
  type: string,
  companyId: number,
  userId: number,
  filters?: any
) {
  let data: any = {}

  switch (type) {
    case 'inventory':
      const products = await prisma.estoqueProduto.findMany({
        where: {
          id_empresa: companyId,
          status_ativo: true,
          ...filters
        },
        include: {
          categoria: true
        }
      })

      data = {
        reportType: 'Relatório de Estoque',
        generatedAt: new Date().toISOString(),
        company: await prisma.empresa.findUnique({
          where: { id_empresa: companyId }
        }),
        summary: {
          totalProducts: products.length,
          totalStock: products.reduce((sum, p) => sum + p.quantidade_estoque, 0),
          lowStock: products.filter((p) => p.quantidade_estoque < p.estoque_minimo).length,
          criticalStock: products.filter((p) => p.quantidade_estoque === 0).length,
          totalValue: products.reduce(
            (sum, p) => sum + (p.valor ? parseFloat(p.valor.toString()) : 0) * p.quantidade_estoque,
            0
          )
        },
        products: products.map((p) => ({
          id: p.id_produto,
          codigo: p.codigo,
          descricao: p.descricao,
          categoria: p.categoria?.nome_categoria,
          estoque: p.quantidade_estoque,
          minimo: p.estoque_minimo,
          maximo: p.estoque_maximo,
          valor: p.valor,
          status:
            p.quantidade_estoque === 0
              ? 'CRÍTICO'
              : p.quantidade_estoque < p.estoque_minimo
              ? 'BAIXO'
              : 'NORMAL'
        }))
      }
      break

    case 'fiscal':
      const invoices = await prisma.notaFiscal.findMany({
        where: {
          id_empresa: companyId,
          ...filters
        },
        orderBy: { data_criacao: 'desc' }
      })

      data = {
        reportType: 'Relatório Fiscal',
        generatedAt: new Date().toISOString(),
        summary: {
          totalInvoices: invoices.length,
          totalValue: invoices.reduce(
            (sum, inv) => sum + (inv.valor_total ? parseFloat(inv.valor_total.toString()) : 0),
            0
          )
        },
        invoices: invoices.map((inv) => ({
          id: inv.id_nf,
          numero: inv.numero_nf,
          serie: inv.serie,
          tipo: inv.tipo_nf,
          valor: inv.valor_total,
          fornecedor: inv.fornecedor_nome,
          cnpj: inv.fornecedor_cnpj,
          data: inv.data_criacao
        }))
      }
      break

    case 'users':
      const users = await prisma.usuario.findMany({
        where: {
          id_empresa: companyId,
          ...filters
        },
        include: {
          permissao: true,
          cargo: true
        }
      })

      data = {
        reportType: 'Relatório de Usuários',
        generatedAt: new Date().toISOString(),
        summary: {
          totalUsers: users.length,
          activeUsers: users.filter((u) => u.status_ativo).length,
          admins: users.filter((u) => u.permissao.nivel_acesso === 1).length,
          managers: users.filter((u) => u.permissao.nivel_acesso === 2).length,
          regularUsers: users.filter((u) => u.permissao.nivel_acesso === 3).length
        },
        users: users.map((u) => ({
          id: u.id_usuario,
          nome: u.nome,
          email: u.email,
          telefone: u.telefone,
          cargo: u.cargo?.nome_cargo,
          permissao: u.permissao.nome_permissao,
          status: u.status_ativo ? 'Ativo' : 'Inativo',
          ultimoLogin: u.ultimo_login
        }))
      }
      break

    case 'movements':
      const movements = await prisma.movimentacaoEstoque.findMany({
        where: {
          produto: { id_empresa: companyId },
          ...filters
        },
        include: {
          produto: true,
          usuario: true
        },
        orderBy: { data_mov: 'desc' },
        take: 500
      })

      data = {
        reportType: 'Relatório de Movimentações',
        generatedAt: new Date().toISOString(),
        summary: {
          totalMovements: movements.length,
          entries: movements.filter((m) => m.tipo_mov === 'Entrada').length,
          exits: movements.filter((m) => m.tipo_mov === 'Saida').length
        },
        movements: movements.map((m) => ({
          id: m.id_mov_estoque,
          tipo: m.tipo_mov,
          produto: m.produto.descricao,
          quantidade: m.quantidade,
          usuario: m.usuario.nome,
          data: m.data_mov,
          motivo: m.motivo,
          saldoAnterior: m.saldo_anterior,
          saldoAtual: m.saldo_atual
        }))
      }
      break

    default:
      throw new Error('Tipo de relatório inválido')
  }

  // Salvar referência do relatório
  const relatorio = await prisma.relatorio.create({
    data: {
      id_empresa: companyId,
      id_usuario_gerador: userId,
      tipo_relatorio: type,
      nome_relatorio: data.reportType,
      parametros: filters || {},
      status_geracao: 'concluido'
    }
  })

  // Log de auditoria
  await prisma.logAuditoria.create({
    data: {
      id_empresa: companyId,
      id_usuario: userId,
      modulo: 'relatorios',
      acao: 'gerar',
      descricao: `Relatório ${type} gerado`,
      dados_novos: { relatorio_id: relatorio.id_relatorio }
    }
  })

  return {
    success: true,
    data: {
      reportId: relatorio.id_relatorio,
      reportData: data,
      json: JSON.stringify(data, null, 2)
    }
  }
}
\`\`\`

### 8. LOGS DE AUDITORIA AUTOMÁTICOS

\`\`\`typescript
// auditMiddleware.ts - IMPLEMENTAÇÃO OBRIGATÓRIA

export function auditLog(modulo: string, acao: string) {
  return async (req: Request, res: Response, next: NextFunction) => {
    const originalJson = res.json.bind(res)

    res.json = (body: any) => {
      // Log apenas em operações bem-sucedidas
      if (body.success !== false) {
        prisma.logAuditoria
          .create({
            data: {
              id_empresa: req.user.id_empresa,
              id_usuario: req.user.id_usuario,
              modulo,
              acao,
              descricao: `${acao} em ${modulo}`,
              ip_address: req.ip || req.connection.remoteAddress,
              user_agent: req.get('user-agent'),
              dados_novos: body.data || {}
            }
          })
          .catch((error) => {
            console.error('[v0] Erro ao registrar log de auditoria:', error)
          })
      }

      return originalJson(body)
    }

    next()
  }
}

// Uso em rotas
router.post(
  '/produtos',
  authenticateToken,
  requireRole('admin', 'manager'),
  auditLog('produtos', 'create'),
  productController.create
)
\`\`\`

---

## ENDPOINTS COMPLETOS (40+ ROTAS)

### Autenticação
- **POST /api/auth/login** - Login (email ou ID + senha)
- **POST /api/auth/refresh** - Renovar access token
- **POST /api/auth/logout** - Logout
- **GET /api/auth/me** - Dados do usuário logado

### Empresas
- **GET /api/empresas** - Listar (admin only)
- **GET /api/empresas/:id** - Buscar por ID
- **POST /api/empresas** - Criar (admin only)
- **PUT /api/empresas/:id** - Atualizar (admin only)
- **DELETE /api/empresas/:id** - Deletar (admin only)

### Usuários
- **GET /api/usuarios** - Listar da empresa
- **GET /api/usuarios/:id** - Buscar por ID
- **POST /api/usuarios** - Criar (admin/manager)
- **PUT /api/usuarios/:id** - Atualizar (não pode alterar próprio cargo)
- **DELETE /api/usuarios/:id** - Deletar (admin only)

### Permissões
- **GET /api/permissoes** - Listar todas
- **GET /api/permissoes/:id** - Buscar por ID
- **POST /api/permissoes** - Criar (admin only)
- **PUT /api/permissoes/:id** - Atualizar (admin only)

### Cargos
- **GET /api/cargos** - Listar da empresa
- **POST /api/cargos** - Criar (admin only)
- **PUT /api/cargos/:id** - Atualizar (admin only)
- **DELETE /api/cargos/:id** - Deletar (admin only)

### Departamentos
- **GET /api/departamentos** - Listar da empresa
- **POST /api/departamentos** - Criar (admin only)
- **PUT /api/departamentos/:id** - Atualizar (admin only)
- **DELETE /api/departamentos/:id** - Deletar (admin only)

### Produtos/Estoque
- **GET /api/produtos** - Listar da empresa
- **GET /api/produtos/:id** - Buscar por ID
- **GET /api/produtos/categoria/:id** - Por categoria
- **GET /api/produtos/alertas** - Estoque baixo/crítico
- **POST /api/produtos** - Criar
- **PUT /api/produtos/:id** - Atualizar
- **DELETE /api/produtos/:id** - Deletar

### Categorias
- **GET /api/categorias** - Listar da empresa
- **GET /api/categorias/:id** - Buscar por ID
- **POST /api/categorias** - Criar
- **PUT /api/categorias/:id** - Atualizar
- **DELETE /api/categorias/:id** - Deletar

### Movimentações de Estoque
- **GET /api/movimentacoes** - Listar da empresa
- **POST /api/movimentacoes** - Criar (validação de estoque)
- **GET /api/movimentacoes/produto/:id** - Por produto
- **GET /api/movimentacoes/usuario/:id** - Por usuário

### Notas Fiscais
- **GET /api/notas** - Listar da empresa
- **GET /api/notas/:id** - Buscar por ID
- **GET /api/notas/:id/xml** - Download XML
- **POST /api/notas/upload** - Upload XML (parse automático)
- **PUT /api/notas/:id** - Atualizar
- **DELETE /api/notas/:id** - Deletar

### Tickets/Requisições
- **GET /api/tickets** - Listar (filtrar por role: user vê só seus)
- **GET /api/tickets/:id** - Buscar por ID
- **POST /api/tickets** - Criar requisição
- **PUT /api/tickets/:id** - Atualizar
- **PUT /api/tickets/:id/aprovar** - Aprovar (admin/manager, com movimentação automática)
- **PUT /api/tickets/:id/rejeitar** - Rejeitar (admin/manager)
- **DELETE /api/tickets/:id** - Deletar

### Relatórios
- **GET /api/relatorios** - Listar gerados
- **POST /api/relatorios/gerar** - Gerar novo (JSON)
- **GET /api/relatorios/:id/download** - Download JSON

### Logs de Auditoria
- **GET /api/logs** - Listar (admin/manager only, NUNCA deletar)
- **GET /api/logs/usuario/:id** - Por usuário
- **GET /api/logs/modulo/:modulo** - Por módulo

### Dashboard
- **GET /api/dashboard/stats** - Estatísticas gerais da empresa

---

## VARIÁVEIS DE AMBIENTE (.env.example)

\`\`\`env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/workbox"

# JWT Secrets (MUDAR EM PRODUÇÃO)
JWT_SECRET="your-super-secret-jwt-key-change-in-production-minimum-32-chars"
JWT_REFRESH_SECRET="your-super-secret-refresh-key-change-in-production-minimum-32-chars"

# Server
PORT=3001
NODE_ENV=development

# CORS
CORS_ORIGIN="http://localhost:3000"

# Bcrypt
BCRYPT_ROUNDS=10

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
\`\`\`

---

## PACKAGE.JSON

\`\`\`json
{
  "name": "workbox-backend",
  "version": "1.0.0",
  "description": "WorkBox Backend - Sistema de Gestão de Patrimônio e Estoque",
  "main": "dist/server.js",
  "scripts": {
    "dev": "nodemon src/server.ts",
    "build": "tsc",
    "start": "node dist/server.js",
    "prisma:generate": "prisma generate",
    "prisma:migrate": "prisma migrate dev",
    "prisma:studio": "prisma studio",
    "prisma:seed": "ts-node prisma/seed.ts",
    "prisma:deploy": "prisma migrate deploy"
  },
  "dependencies": {
    "@prisma/client": "^5.8.0",
    "bcrypt": "^5.1.1",
    "cors": "^2.8.5",
    "dotenv": "^16.3.1",
    "express": "^4.18.2",
    "express-rate-limit": "^7.1.5",
    "helmet": "^7.1.0",
    "jsonwebtoken": "^9.0.2",
    "multer": "^1.4.5-lts.1",
    "xml2js": "^0.6.2",
    "zod": "^3.22.4"
  },
  "devDependencies": {
    "@types/bcrypt": "^5.0.2",
    "@types/cors": "^2.8.17",
    "@types/express": "^4.17.21",
    "@types/jsonwebtoken": "^9.0.5",
    "@types/multer": "^1.4.11",
    "@types/node": "^20.10.6",
    "@types/xml2js": "^0.4.14",
    "nodemon": "^3.0.2",
    "prisma": "^5.8.0",
    "ts-node": "^10.9.2",
    "typescript": "^5.3.3"
  }
}
\`\`\`

---

## TSCONFIG.JSON

\`\`\`json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "lib": ["ES2020"],
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "moduleResolution": "node",
    "types": ["node"]
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
\`\`\`

---

## COMANDOS DE SETUP FINAL

\`\`\`bash
# 1. Instalar dependências
npm install

# 2. Configurar .env
cp .env.example .env
# Editar .env com suas credenciais

# 3. Aplicar migrations
npx prisma migrate dev --name init

# 4. Gerar Prisma Client
npx prisma generate

# 5. Executar seeds
npx prisma db seed

# 6. Rodar em desenvolvimento
npm run dev

# 7. Build para produção
npm run build

# 8. Rodar em produção
npm start
\`\`\`

---

## ENTREGA FINAL ESPERADA

Após implementar este prompt, você DEVE ter um backend completo com:

1. ✅ **Estrutura de pastas** exatamente como especificado
2. ✅ **Schema Prisma** completo e funcional
3. ✅ **SQL com triggers, functions, indexes e views** rodando no PostgreSQL
4. ✅ **40+ endpoints** REST funcionando perfeitamente
5. ✅ **Autenticação JWT** com refresh tokens
6. ✅ **Middlewares** de auth, permissões, audit, rate limit, error handler
7. ✅ **Services** com toda lógica de negócio
8. ✅ **Controllers** delegando para services
9. ✅ **Validações Zod** em todas as rotas
10. ✅ **Logs de auditoria** automáticos e protegidos contra exclusão
11. ✅ **Upload e parse de XML** funcionando
12. ✅ **Geração de relatórios** em JSON
13. ✅ **Filtro automático** por empresa em todas as queries
14. ✅ **Validação de estoque** com transações
15. ✅ **Sistema de aprovação** de requisições com movimentação automática
16. ✅ **Usuário não pode alterar próprio cargo**
17. ✅ **Hash de senhas** com bcrypt
18. ✅ **CORS** configurado
19. ✅ **Rate limiting** implementado
20. ✅ **Helmet** para segurança HTTP
21. ✅ **TypeScript** 100%
22. ✅ **Respostas padronizadas** (success/error)
23. ✅ **README.md** com instruções de setup
24. ✅ **Seeds** para dados iniciais

## TESTE FINAL

Após setup, testar:

\`\`\`bash
# 1. Login
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"identifier": "admin@workbox.com", "senha": "admin123"}'

# 2. Listar produtos (com token)
curl http://localhost:3001/api/produtos \
  -H "Authorization: Bearer SEU_TOKEN_AQUI"

# 3. Criar movimentação
curl -X POST http://localhost:3001/api/movimentacoes \
  -H "Authorization: Bearer SEU_TOKEN_AQUI" \
  -H "Content-Type: application/json" \
  -d '{"id_produto": 1, "tipo_mov": "Entrada", "quantidade": 10}'

# 4. Gerar relatório
curl -X POST http://localhost:3001/api/relatorios/gerar \
  -H "Authorization: Bearer SEU_TOKEN_AQUI" \
  -H "Content-Type: application/json" \
  -d '{"type": "inventory"}'
\`\`\`

Se todos os testes funcionarem, o backend está 100% pronto para integração com o frontend!

---

**FIM DO PROMPT - COPIE E COLE EM CLAUDE/CHATGPT PARA GERAR O BACKEND COMPLETO**
