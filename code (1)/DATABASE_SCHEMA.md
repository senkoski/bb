# WorkBox - Schema do Banco de Dados PostgreSQL

## Visão Geral

Sistema completo de gestão de patrimônio e estoque com 16 tabelas, triggers, functions, indexes e views.

---

## TABELAS

### 1. empresas
Armazena informações das empresas cadastradas no sistema.

| Coluna | Tipo | Descrição | Constraints |
|--------|------|-----------|-------------|
| id_empresa | SERIAL | ID único da empresa | PRIMARY KEY |
| nome_empresa | VARCHAR(255) | Nome da empresa | NOT NULL |
| cnpj | VARCHAR(18) | CNPJ da empresa | NOT NULL, UNIQUE |
| email_empresarial | VARCHAR(255) | Email corporativo | NULL |
| telefone | VARCHAR(20) | Telefone | NULL |
| cep | VARCHAR(9) | CEP | NULL |
| estado | CHAR(2) | UF (sigla estado) | NULL |
| cidade | VARCHAR(100) | Cidade | NULL |
| bairro | VARCHAR(100) | Bairro | NULL |
| endereco | VARCHAR(100) | Rua/Avenida | NULL |
| numero | VARCHAR(10) | Número do endereço | NULL |
| complemento | VARCHAR(100) | Complemento | NULL |
| referencia | VARCHAR(255) | Ponto de referência | NULL |
| status_ativo | BOOLEAN | Status da empresa | NOT NULL, DEFAULT true |
| data_criacao | TIMESTAMP(3) | Data de criação | NOT NULL, DEFAULT CURRENT_TIMESTAMP |
| data_atualizacao | TIMESTAMP(3) | Data de atualização | NOT NULL, DEFAULT CURRENT_TIMESTAMP |

**Indexes:**
- `idx_empresas_cnpj` em `cnpj`
- `idx_empresas_status` em `status_ativo`

---

### 2. permissoes
Armazena níveis de acesso e permissões do sistema.

| Coluna | Tipo | Descrição | Constraints |
|--------|------|-----------|-------------|
| id_permissao | SERIAL | ID único da permissão | PRIMARY KEY |
| nome_permissao | VARCHAR(50) | Nome da permissão | NOT NULL |
| descricao | TEXT | Descrição | NULL |
| nivel_acesso | INTEGER | Nível (1=Admin, 2=Manager, 3=User) | NOT NULL |
| pode_gerenciar_usuarios | BOOLEAN | Permissão | NOT NULL, DEFAULT false |
| pode_gerenciar_empresas | BOOLEAN | Permissão | NOT NULL, DEFAULT false |
| pode_gerenciar_patrimonio | BOOLEAN | Permissão | NOT NULL, DEFAULT false |
| pode_gerenciar_estoque | BOOLEAN | Permissão | NOT NULL, DEFAULT false |
| pode_gerenciar_fiscal | BOOLEAN | Permissão | NOT NULL, DEFAULT false |
| pode_gerar_relatorios | BOOLEAN | Permissão | NOT NULL, DEFAULT false |
| data_criacao | TIMESTAMP(3) | Data de criação | NOT NULL, DEFAULT CURRENT_TIMESTAMP |

**Dados padrão:**
1. Administrador (nivel_acesso: 1) - Acesso total
2. Gerente (nivel_acesso: 2) - Acesso gerencial
3. Usuário (nivel_acesso: 3) - Acesso básico

---

### 3. departamentos
Departamentos das empresas.

| Coluna | Tipo | Descrição | Constraints |
|--------|------|-----------|-------------|
| id_departamento | SERIAL | ID único | PRIMARY KEY |
| id_empresa | INTEGER | FK para empresas | NOT NULL, FK |
| nome_departamento | VARCHAR(255) | Nome | NOT NULL |
| descricao | TEXT | Descrição | NULL |
| responsavel | VARCHAR(255) | Nome do responsável | NULL |
| telefone | VARCHAR(20) | Telefone | NULL |
| email | VARCHAR(255) | Email | NULL |
| status_ativo | BOOLEAN | Status | NOT NULL, DEFAULT true |
| data_criacao | TIMESTAMP(3) | Data criação | NOT NULL, DEFAULT CURRENT_TIMESTAMP |
| data_atualizacao | TIMESTAMP(3) | Data atualização | NOT NULL, DEFAULT CURRENT_TIMESTAMP |

**Foreign Keys:**
- `id_empresa` → `empresas(id_empresa)` ON DELETE CASCADE

**Trigger:** `trigger_departamentos_updated_at` - Atualiza `data_atualizacao` automaticamente

---

### 4. cargos
Cargos dentro dos departamentos.

| Coluna | Tipo | Descrição | Constraints |
|--------|------|-----------|-------------|
| id_cargo | SERIAL | ID único | PRIMARY KEY |
| id_empresa | INTEGER | FK para empresas | NOT NULL, FK |
| id_departamento | INTEGER | FK para departamentos | NOT NULL, FK |
| nome_cargo | VARCHAR(100) | Nome | NOT NULL |
| descricao | TEXT | Descrição | NULL |
| departamento | VARCHAR(100) | Nome depto (redundante) | NULL |
| nivel_hierarquico | INTEGER | Nível hierárquico | NULL |
| status_ativo | BOOLEAN | Status | NOT NULL, DEFAULT true |
| data_criacao | TIMESTAMP(3) | Data criação | NOT NULL, DEFAULT CURRENT_TIMESTAMP |

**Foreign Keys:**
- `id_empresa` → `empresas(id_empresa)` ON DELETE CASCADE
- `id_departamento` → `departamentos(id_departamento)` ON DELETE CASCADE

---

### 5. usuarios
Usuários do sistema.

| Coluna | Tipo | Descrição | Constraints |
|--------|------|-----------|-------------|
| id_usuario | SERIAL | ID único | PRIMARY KEY |
| id_empresa | INTEGER | FK para empresas | NOT NULL, FK |
| id_cargo | INTEGER | FK para cargos | NULL, FK |
| id_permissao | INTEGER | FK para permissões | NOT NULL, FK |
| nome | VARCHAR(255) | Nome completo | NOT NULL |
| email | VARCHAR(255) | Email (login) | NOT NULL, UNIQUE |
| senha_usuario | VARCHAR(255) | Senha hash (bcrypt) | NOT NULL |
| telefone | VARCHAR(20) | Telefone | NULL |
| status_ativo | BOOLEAN | Status | NOT NULL, DEFAULT true |
| data_criacao | TIMESTAMP(3) | Data criação | NOT NULL, DEFAULT CURRENT_TIMESTAMP |
| data_atualizacao | TIMESTAMP(3) | Data atualização | NOT NULL, DEFAULT CURRENT_TIMESTAMP |
| ultimo_login | TIMESTAMP(3) | Último login | NULL |

**Foreign Keys:**
- `id_empresa` → `empresas(id_empresa)` ON DELETE CASCADE
- `id_cargo` → `cargos(id_cargo)` ON DELETE SET NULL
- `id_permissao` → `permissoes(id_permissao)` ON DELETE RESTRICT

**Indexes:**
- `idx_usuarios_email` em `email`
- `idx_usuarios_empresa` em `id_empresa`
- `idx_usuarios_permissao` em `id_permissao`
- `idx_usuarios_status` em `status_ativo`

**Trigger:** `trigger_usuarios_updated_at` - Atualiza `data_atualizacao` automaticamente

**Validações importantes:**
- Usuário NÃO pode alterar próprio `id_cargo` ou `id_permissao` (middleware backend)
- Login aceita `email` OU `id_usuario`

---

### 6. categorias_produtos
Categorias de produtos (Patrimônio, Estoque, Consumo).

| Coluna | Tipo | Descrição | Constraints |
|--------|------|-----------|-------------|
| id_categoria | SERIAL | ID único | PRIMARY KEY |
| id_empresa | INTEGER | FK para empresas | NOT NULL, FK |
| nome_categoria | VARCHAR(255) | Nome | NOT NULL |
| descricao | TEXT | Descrição | NULL |
| tipo_categoria | VARCHAR(50) | Tipo (Patrimonio/Estoque/Consumo) | NULL |
| vida_util_meses | INTEGER | Vida útil em meses | NULL |
| taxa_depreciacao | NUMERIC(5,2) | Taxa de depreciação | NULL |
| status_ativo | BOOLEAN | Status | NOT NULL, DEFAULT true |
| data_criacao | TIMESTAMP(3) | Data criação | NOT NULL, DEFAULT CURRENT_TIMESTAMP |

**Foreign Keys:**
- `id_empresa` → `empresas(id_empresa)` ON DELETE CASCADE

---

### 7. estoque_produtos
Produtos em estoque.

| Coluna | Tipo | Descrição | Constraints |
|--------|------|-----------|-------------|
| id_produto | SERIAL | ID único | PRIMARY KEY |
| id_empresa | INTEGER | FK para empresas | NOT NULL, FK |
| id_categoria | INTEGER | FK para categorias | NULL, FK |
| codigo | VARCHAR(255) | SKU/Código interno | NOT NULL |
| descricao | VARCHAR(500) | Descrição | NOT NULL |
| quantidade_estoque | INTEGER | Quantidade atual | NOT NULL, DEFAULT 0 |
| estoque_minimo | INTEGER | Estoque mínimo | NOT NULL, DEFAULT 0 |
| estoque_maximo | INTEGER | Estoque máximo | NULL |
| valor | NUMERIC(15,2) | Valor unitário | NULL |
| observacoes | TEXT | Observações | NULL |
| status_ativo | BOOLEAN | Status | NOT NULL, DEFAULT true |
| data_criacao | TIMESTAMP(3) | Data criação | NOT NULL, DEFAULT CURRENT_TIMESTAMP |
| data_atualizacao | TIMESTAMP(3) | Data atualização | NOT NULL, DEFAULT CURRENT_TIMESTAMP |

**Foreign Keys:**
- `id_empresa` → `empresas(id_empresa)` ON DELETE CASCADE
- `id_categoria` → `categorias_produtos(id_categoria)` ON DELETE SET NULL

**Indexes:**
- `idx_produtos_codigo` em `codigo`
- `idx_produtos_empresa` em `id_empresa`
- `idx_produtos_categoria` em `id_categoria`
- `idx_produtos_status` em `status_ativo`
- `idx_produtos_estoque` em `quantidade_estoque`

**Trigger:** `trigger_produtos_updated_at` - Atualiza `data_atualizacao` automaticamente

---

### 8. movimentacoes_estoque
Registro de entradas e saídas de estoque.

| Coluna | Tipo | Descrição | Constraints |
|--------|------|-----------|-------------|
| id_mov_estoque | SERIAL | ID único | PRIMARY KEY |
| id_produto | INTEGER | FK para produtos | NOT NULL, FK |
| id_usuario | INTEGER | FK para usuários | NOT NULL, FK |
| id_departamento | INTEGER | FK para departamentos | NULL, FK |
| tipo_mov | VARCHAR(50) | Entrada ou Saida | NOT NULL |
| quantidade | INTEGER | Quantidade movimentada | NOT NULL |
| data_mov | TIMESTAMP(3) | Data movimentação | NOT NULL, DEFAULT CURRENT_TIMESTAMP |
| motivo | VARCHAR(500) | Motivo | NULL |
| comprovante | VARCHAR(500) | Path comprovante | NULL |
| observacoes | TEXT | Observações | NULL |
| saldo_anterior | INTEGER | Saldo antes | NULL |
| saldo_atual | INTEGER | Saldo depois | NULL |

**Foreign Keys:**
- `id_produto` → `estoque_produtos(id_produto)` ON DELETE CASCADE
- `id_usuario` → `usuarios(id_usuario)` ON DELETE CASCADE
- `id_departamento` → `departamentos(id_departamento)` ON DELETE SET NULL

**Indexes:**
- `idx_movest_produto` em `id_produto`
- `idx_movest_usuario` em `id_usuario`
- `idx_movest_data` em `data_mov DESC`
- `idx_movest_tipo` em `tipo_mov`

**Triggers:**
1. `trigger_validar_movimentacao` - Valida estoque ANTES de saída
2. `trigger_atualizar_estoque` - Atualiza `quantidade_estoque` do produto DEPOIS da movimentação

**Validações automáticas:**
- Se `tipo_mov = 'Saida'`, verifica se há estoque suficiente
- Calcula `saldo_anterior` e `saldo_atual` automaticamente
- Atualiza `estoque_produtos.quantidade_estoque`

---

### 9. bens_patrimoniais
Bens patrimoniais da empresa.

| Coluna | Tipo | Descrição | Constraints |
|--------|------|-----------|-------------|
| id_bem | SERIAL | ID único | PRIMARY KEY |
| id_empresa | INTEGER | FK para empresas | NOT NULL, FK |
| id_departamento | INTEGER | FK para departamentos | NULL, FK |
| id_categoria | INTEGER | FK para categorias | NULL, FK |
| descricao | VARCHAR(500) | Descrição | NOT NULL |
| numero_serie | VARCHAR(255) | Número de série | NULL |
| localizacao_atual | VARCHAR(500) | Localização | NULL |
| status | VARCHAR(50) | Status | NULL |
| observacoes | TEXT | Observações | NULL |
| data_criacao | TIMESTAMP(3) | Data criação | NOT NULL, DEFAULT CURRENT_TIMESTAMP |
| data_atualizacao | TIMESTAMP(3) | Data atualização | NOT NULL, DEFAULT CURRENT_TIMESTAMP |

**Foreign Keys:**
- `id_empresa` → `empresas(id_empresa)` ON DELETE CASCADE
- `id_departamento` → `departamentos(id_departamento)` ON DELETE SET NULL
- `id_categoria` → `categorias_produtos(id_categoria)` ON DELETE SET NULL

**Trigger:** `trigger_bens_updated_at` - Atualiza `data_atualizacao` automaticamente

---

### 10. movimentacoes_bens
Movimentações de bens patrimoniais.

| Coluna | Tipo | Descrição | Constraints |
|--------|------|-----------|-------------|
| id_movimentacao | SERIAL | ID único | PRIMARY KEY |
| id_bem | INTEGER | FK para bens | NOT NULL, FK |
| id_usuario | INTEGER | FK para usuários | NOT NULL, FK |
| tipo_movimentacao | VARCHAR(50) | Tipo | NOT NULL |
| data_movimentacao | TIMESTAMP(3) | Data | NOT NULL, DEFAULT CURRENT_TIMESTAMP |
| observacoes | TEXT | Observações | NULL |
| comprovante | VARCHAR(500) | Path comprovante | NULL |
| status_movimentacao | VARCHAR(50) | Status | NULL |

**Foreign Keys:**
- `id_bem` → `bens_patrimoniais(id_bem)` ON DELETE CASCADE
- `id_usuario` → `usuarios(id_usuario)` ON DELETE CASCADE

---

### 11. depreciacao_bens
Cálculo de depreciação de bens patrimoniais.

| Coluna | Tipo | Descrição | Constraints |
|--------|------|-----------|-------------|
| id_depreciacao | SERIAL | ID único | PRIMARY KEY |
| id_bem | INTEGER | FK para bens | NOT NULL, FK |
| mes_ano_referencia | DATE | Mês/Ano | NOT NULL |
| valor_depreciacao_mes | NUMERIC(15,2) | Valor do mês | NULL |
| valor_acumulado | NUMERIC(15,2) | Acumulado | NULL |
| valor_contabil | NUMERIC(15,2) | Valor contábil | NULL |
| data_calculo | TIMESTAMP(3) | Data cálculo | NOT NULL, DEFAULT CURRENT_TIMESTAMP |

**Foreign Keys:**
- `id_bem` → `bens_patrimoniais(id_bem)` ON DELETE CASCADE

---

### 12. notas_fiscais
Notas fiscais eletrônicas (XML).

| Coluna | Tipo | Descrição | Constraints |
|--------|------|-----------|-------------|
| id_nf | SERIAL | ID único | PRIMARY KEY |
| id_empresa | INTEGER | FK para empresas | NOT NULL, FK |
| numero_nf | VARCHAR(255) | Número da NF | NOT NULL |
| serie | VARCHAR(50) | Série | NULL |
| tipo_nf | VARCHAR(50) | Tipo (NF-e, NFC-e) | NOT NULL |
| valor_total | NUMERIC(15,2) | Valor total | NULL |
| xml | TEXT | XML completo | NULL |
| observacoes | TEXT | Observações | NULL |
| fornecedor_cnpj | VARCHAR(18) | CNPJ fornecedor | NULL |
| fornecedor_nome | VARCHAR(500) | Nome fornecedor | NULL |
| data_criacao | TIMESTAMP(3) | Data criação | NOT NULL, DEFAULT CURRENT_TIMESTAMP |
| data_atualizacao | TIMESTAMP(3) | Data atualização | NULL |

**Foreign Keys:**
- `id_empresa` → `empresas(id_empresa)` ON DELETE CASCADE

**Indexes:**
- `idx_nf_empresa` em `id_empresa`
- `idx_nf_numero` em `numero_nf`
- `idx_nf_data` em `data_criacao DESC`

**Funcionalidades:**
- Upload de XML via API
- Parse automático do XML para extrair dados
- Download do XML original

---

### 13. tickets
Requisições de patrimônio e suporte.

| Coluna | Tipo | Descrição | Constraints |
|--------|------|-----------|-------------|
| id_ticket | SERIAL | ID único | PRIMARY KEY |
| id_empresa | INTEGER | FK para empresas | NOT NULL, FK |
| id_usuario_solicitante | INTEGER | FK usuário solicitante | NOT NULL, FK |
| id_setor_solicitante | INTEGER | FK departamento | NULL, FK |
| id_categoria_produto | INTEGER | FK categoria | NULL, FK |
| id_produto | INTEGER | FK produto | NULL, FK |
| quantidade | INTEGER | Quantidade | DEFAULT 1 |
| tipo_ticket | VARCHAR(50) | Tipo | NULL |
| titulo | VARCHAR(500) | Título | NOT NULL |
| descricao | TEXT | Descrição | NULL |
| prioridade | VARCHAR(50) | Prioridade | NULL |
| status_ticket | VARCHAR(50) | Status | NOT NULL |
| data_abertura | TIMESTAMP(3) | Data abertura | NOT NULL, DEFAULT CURRENT_TIMESTAMP |
| data_limite | DATE | Data limite | NULL |
| data_conclusao | TIMESTAMP(3) | Data conclusão | NULL |
| id_usuario_responsavel | INTEGER | FK usuário responsável | NULL, FK |
| observacoes_resolucao | TEXT | Observações resolução | NULL |

**Foreign Keys:**
- `id_empresa` → `empresas(id_empresa)` ON DELETE CASCADE
- `id_usuario_solicitante` → `usuarios(id_usuario)` ON DELETE CASCADE
- `id_setor_solicitante` → `departamentos(id_departamento)` ON DELETE SET NULL
- `id_categoria_produto` → `categorias_produtos(id_categoria)` ON DELETE SET NULL
- `id_produto` → `estoque_produtos(id_produto)` ON DELETE SET NULL
- `id_usuario_responsavel` → `usuarios(id_usuario)` ON DELETE SET NULL

**Indexes:**
- `idx_tickets_empresa` em `id_empresa`
- `idx_tickets_solicitante` em `id_usuario_solicitante`
- `idx_tickets_status` em `status_ticket`
- `idx_tickets_prioridade` em `prioridade`
- `idx_tickets_data` em `data_abertura DESC`

**Estados do ticket:**
- `aberto` → `em_andamento` → `aprovado`/`rejeitado` → `concluido`

**Regras de negócio:**
- Usuário comum só cria requisições
- Admin/Manager aprovam/rejeitam
- Aprovação cria movimentação de saída automática

---

### 14. relatorios
Relatórios gerados.

| Coluna | Tipo | Descrição | Constraints |
|--------|------|-----------|-------------|
| id_relatorio | SERIAL | ID único | PRIMARY KEY |
| id_empresa | INTEGER | FK para empresas | NOT NULL, FK |
| id_usuario_gerador | INTEGER | FK usuário gerador | NOT NULL, FK |
| tipo_relatorio | VARCHAR(100) | Tipo | NOT NULL |
| nome_relatorio | VARCHAR(255) | Nome | NOT NULL |
| parametros | JSONB | Parâmetros JSON | NULL |
| arquivo_path | VARCHAR(500) | Path arquivo | NULL |
| data_geracao | TIMESTAMP(3) | Data geração | NOT NULL, DEFAULT CURRENT_TIMESTAMP |
| status_geracao | VARCHAR(50) | Status | NULL |

**Foreign Keys:**
- `id_empresa` → `empresas(id_empresa)` ON DELETE CASCADE
- `id_usuario_gerador` → `usuarios(id_usuario)` ON DELETE CASCADE

**Tipos de relatório:**
- `inventory` - Relatório de estoque
- `fiscal` - Relatório fiscal
- `users` - Relatório de usuários
- `movements` - Relatório de movimentações

---

### 15. logs_auditoria
Logs de auditoria (PROTEGIDA CONTRA EXCLUSÃO).

| Coluna | Tipo | Descrição | Constraints |
|--------|------|-----------|-------------|
| id_log | SERIAL | ID único | PRIMARY KEY |
| id_empresa | INTEGER | FK para empresas | NOT NULL, FK |
| id_usuario | INTEGER | FK para usuários | NULL, FK |
| modulo | VARCHAR(100) | Módulo | NOT NULL |
| acao | VARCHAR(100) | Ação | NOT NULL |
| descricao | TEXT | Descrição | NULL |
| ip_address | VARCHAR(45) | IP | NULL |
| user_agent | TEXT | User agent | NULL |
| data_hora | TIMESTAMP(3) | Data/hora | NOT NULL, DEFAULT CURRENT_TIMESTAMP |
| dados_anteriores | JSONB | Estado anterior JSON | NULL |
| dados_novos | JSONB | Estado novo JSON | NULL |

**Foreign Keys:**
- `id_empresa` → `empresas(id_empresa)` ON DELETE CASCADE
- `id_usuario` → `usuarios(id_usuario)` ON DELETE SET NULL

**Indexes:**
- `idx_logs_empresa` em `id_empresa`
- `idx_logs_usuario` em `id_usuario`
- `idx_logs_modulo` em `modulo`
- `idx_logs_data` em `data_hora DESC`

**Trigger:** `trigger_prevenir_exclusao_logs` - **IMPEDE EXCLUSÃO DE LOGS**

**Importante:**
- Logs NUNCA podem ser deletados
- Registram: create, update, delete, approve, reject, upload, generate
- Incluem IP e user agent

---

## VIEWS

### view_produtos_estoque_critico
Produtos com estoque baixo ou crítico.

\`\`\`sql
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
\`\`\`

### view_tickets_pendentes
Tickets em aberto ou em andamento.

\`\`\`sql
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
\`\`\`

### view_movimentacoes_recentes
Últimas 100 movimentações.

\`\`\`sql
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
\`\`\`

### view_usuarios_ativos
Usuários ativos com suas permissões.

\`\`\`sql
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
\`\`\`

---

## FUNCTIONS E TRIGGERS

### update_updated_at_column()
Atualiza `data_atualizacao` automaticamente em UPDATE.

**Aplicado em:**
- empresas
- usuarios
- estoque_produtos
- departamentos
- bens_patrimoniais

### validar_movimentacao_estoque()
Valida estoque ANTES de movimentação de saída.

**Trigger:** `trigger_validar_movimentacao` BEFORE INSERT em `movimentacoes_estoque`

**Regras:**
- Se `tipo_mov = 'Saida'`, verifica se há estoque >= quantidade
- Calcula `saldo_anterior` e `saldo_atual`
- Lança exceção se estoque insuficiente

### atualizar_estoque_produto()
Atualiza estoque DEPOIS de movimentação.

**Trigger:** `trigger_atualizar_estoque` AFTER INSERT em `movimentacoes_estoque`

**Regras:**
- Se `tipo_mov = 'Entrada'`: soma quantidade
- Se `tipo_mov = 'Saida'`: subtrai quantidade
- Atualiza `data_atualizacao` do produto

### prevenir_exclusao_logs()
Impede exclusão de logs de auditoria.

**Trigger:** `trigger_prevenir_exclusao_logs` BEFORE DELETE em `logs_auditoria`

**Regra:**
- Sempre lança exceção: "Logs de auditoria não podem ser excluídos"

### registrar_ultimo_login(usuario_id)
Registra data/hora do último login.

**Uso:** Chamado após login bem-sucedido no backend

---

## RESUMO DE RELACIONAMENTOS

\`\`\`
empresas (1) → (N) departamentos
empresas (1) → (N) usuarios
empresas (1) → (N) categorias_produtos
empresas (1) → (N) estoque_produtos
empresas (1) → (N) bens_patrimoniais
empresas (1) → (N) notas_fiscais
empresas (1) → (N) tickets
empresas (1) → (N) relatorios
empresas (1) → (N) logs_auditoria
empresas (1) → (N) cargos

departamentos (1) → (N) cargos
departamentos (1) → (N) bens_patrimoniais
departamentos (1) → (N) movimentacoes_estoque
departamentos (1) → (N) tickets

cargos (1) → (N) usuarios

permissoes (1) → (N) usuarios

usuarios (1) → (N) movimentacoes_estoque
usuarios (1) → (N) movimentacoes_bens
usuarios (1) → (N) tickets (solicitante)
usuarios (1) → (N) tickets (responsavel)
usuarios (1) → (N) relatorios
usuarios (1) → (N) logs_auditoria

categorias_produtos (1) → (N) estoque_produtos
categorias_produtos (1) → (N) bens_patrimoniais
categorias_produtos (1) → (N) tickets

estoque_produtos (1) → (N) movimentacoes_estoque
estoque_produtos (1) → (N) tickets

bens_patrimoniais (1) → (N) movimentacoes_bens
bens_patrimoniais (1) → (N) depreciacao_bens
\`\`\`

---

## TAMANHO ESTIMADO DO BANCO

- **Tabelas:** 16
- **Colunas:** ~150
- **Indexes:** 20+
- **Triggers:** 5
- **Functions:** 4
- **Views:** 4
- **Foreign Keys:** 30+

---

**FIM DO SCHEMA**
