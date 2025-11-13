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