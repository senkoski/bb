# WorkBox - Sistema de Gestão de Patrimônio e Estoque

Sistema completo para gerenciamento de patrimônio, estoque e controle fiscal com autenticação multi-empresa e permissões por cargo.

## Características Principais

- Gestão de múltiplas empresas
- Sistema de permissões granular (Admin, Gerente, Usuário)
- Controle de estoque com alertas de estoque baixo
- Requisições de patrimônio com fluxo de aprovação
- Movimentações de entrada e saída
- Gestão de notas fiscais
- Sistema de tickets/suporte
- Relatórios dinâmicos
- Dark Mode e temas customizáveis
- Multi-idioma (PT-BR)
- 100% Responsivo

## Stack Tecnológico

### Frontend
- Next.js 15 (App Router)
- React 19
- TypeScript
- Tailwind CSS
- shadcn/ui
- Lucide Icons

### Backend (para implementar)
- Node.js 18+
- Express.js
- PostgreSQL 14+
- Prisma ORM
- JWT Authentication
- Zod Validation

## Estrutura do Banco de Dados

O sistema utiliza 16 tabelas principais:
- `empresas` - Cadastro de empresas
- `permissoes` - Níveis de acesso
- `departamentos` - Departamentos por empresa
- `cargos` - Cargos e hierarquia
- `usuarios` - Usuários do sistema
- `categorias_produtos` - Categorias de produtos/patrimônio
- `estoque_produtos` - Produtos em estoque
- `movimentacoes_estoque` - Histórico de movimentações
- `bens_patrimoniais` - Bens patrimoniais
- `movimentacoes_bens` - Movimentações de bens
- `depreciacao_bens` - Cálculo de depreciação
- `notas_fiscais` - Notas fiscais
- `tickets` - Sistema de suporte
- `relatorios` - Relatórios gerados
- `logs_auditoria` - Logs de auditoria

## Instalação

### Frontend

\`\`\`bash
# Clone o repositório
git clone https://github.com/seu-usuario/workbox-frontend.git
cd workbox-frontend

# Instale as dependências
npm install

# Configure as variáveis de ambiente
cp .env.example .env.local

# Inicie o servidor de desenvolvimento
npm run dev
\`\`\`

O frontend estará rodando em `http://localhost:3000`

### Backend

Consulte o arquivo `BACKEND_PROMPT.md` para instruções detalhadas de como gerar e configurar o backend usando IA.

\`\`\`bash
# Após gerar o backend
cd workbox-backend

# Instale as dependências
npm install

# Configure o banco de dados
npx prisma migrate dev

# Execute o script de atualização
psql -U seu_usuario -d workbox -f DATABASE_UPDATE.sql

# Inicie o servidor
npm run dev
\`\`\`

O backend estará rodando em `http://localhost:3001`

## Configuração

### Variáveis de Ambiente - Frontend

\`\`\`env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_APP_NAME=WorkBox
\`\`\`

### Variáveis de Ambiente - Backend

\`\`\`env
DATABASE_URL="postgresql://user:password@localhost:5432/workbox"
JWT_SECRET="your-secret-key"
JWT_REFRESH_SECRET="your-refresh-secret"
PORT=3001
NODE_ENV=development
CORS_ORIGIN="http://localhost:3000"
\`\`\`

## Funcionalidades

### Autenticação
- Login com email ou ID de usuário
- Sistema de JWT com refresh tokens
- Multi-empresa com switcher

### Gestão de Usuários
- CRUD completo de usuários
- Permissões por cargo (Admin, Gerente, Usuário)
- Controle de acesso granular
- Telefone de contato
- Usuários não podem alterar o próprio cargo

### Gestão de Estoque
- Cadastro de produtos com SKU
- Controle de estoque mínimo/máximo
- Alertas de estoque baixo
- Categorias dinâmicas (Patrimônio, Estoque, Consumo)

### Movimentações
- Entrada (Compra, Devolução, Transferência)
- Saída (Uso, Perda, Avaria, Transferência)
- Histórico completo de movimentações
- Controle de saldo anterior e atual

### Requisições de Patrimônio
- Criação de requisições (Usuários)
- Aprovação/Rejeição (Admin e Gerente)
- Tipos: Requisição, Transferência, Manutenção, Descarte
- Prioridades: Baixa, Média, Alta, Urgente
- Seleção de categoria e produto específico
- Quantidade solicitada

### Notas Fiscais
- Upload e processamento de XML
- Busca por número ou fornecedor
- Tipos: NF-e, NFC-e, CT-e
- Download do XML original

### Relatórios
- Geração em formato JSON
- Tipos: Estoque, Fiscal, Usuários, Movimentações
- Filtros por período
- Download automático

### Configurações
- Dark Mode / Light Mode
- Cor primária customizável (Verde, Azul, Roxo, Vermelho, Laranja)
- Sidebar compacta
- Notificações
- Perfil do usuário
- Botão "Aplicar Alterações" para salvar todas as configurações de uma vez

## Integração com Backend

O frontend está preparado para integração com a API REST. Todas as chamadas de API estão centralizadas em `lib/api.ts` e utilizam o sistema de fallback para localStorage quando o backend não está disponível.

### Alterações Necessárias no Banco de Dados

Após criar as tabelas iniciais, execute o script `DATABASE_UPDATE.sql` que adiciona:
- `id_categoria_produto` na tabela `tickets` (para requisições de patrimônio)
- `id_produto` na tabela `tickets` (produto específico solicitado)
- `quantidade` na tabela `tickets` (quantidade do produto)

Consulte `BACKEND_PROMPT.md` para gerar o backend completo.

## Suporte

Para dúvidas ou suporte:
- Email: suporte@workbox.com
- Chat interno no sistema

## Licença

MIT License - veja LICENSE para mais detalhes.

## Contribuindo

Contribuições são bem-vindas! Por favor:
1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## Roadmap

- [ ] Implementação do backend completo
- [ ] Integração com API REST
- [ ] Testes automatizados
- [ ] Deploy em produção
- [ ] App mobile (React Native)
- [ ] Exportação de relatórios em PDF/Excel
- [ ] Dashboard com gráficos avançados
- [ ] Sistema de notificações em tempo real
- [ ] Integração com sistemas de ERP
- [ ] Autenticação com OAuth (Google, Microsoft)
- [ ] Backup automático de dados
- [ ] Sistema de depreciação automática de bens
- [ ] Integração com sistemas de pagamento

## Documentação do Backend

### Arquivos Importantes

Para gerar o backend completo, consulte:

1. **BACKEND_PROMPT_COMPLETO.md** - Prompt completo para gerar backend com IA
   - Schema Prisma com 16 tabelas
   - SQL completo com triggers, functions, indexes e views
   - 40+ endpoints REST documentados
   - Controllers, Services, Middlewares, Routes
   - Validações Zod
   - Sistema de autenticação JWT completo
   - Regras de negócio implementadas
   - Exemplos de código prontos para uso

2. **DATABASE_SCHEMA.md** - Schema detalhado do banco de dados
   - 16 tabelas documentadas
   - Todas as colunas, tipos e constraints
   - Foreign keys e relacionamentos
   - Indexes para performance
   - Triggers e functions PostgreSQL
   - 4 views úteis para consultas

3. **DATABASE_UPDATE.sql** - Script de atualização
   - Adiciona colunas necessárias para requisições de patrimônio
   - Constraints e foreign keys

### Como Usar

1. Abra o arquivo `BACKEND_PROMPT_COMPLETO.md`
2. Copie **TODO** o conteúdo
3. Cole em Claude ou ChatGPT
4. A IA gerará o backend completo com todos os arquivos necessários
5. Configure o .env com suas credenciais
6. Execute os comandos de setup
7. O backend estará 100% funcional e integrado com o frontend

### Tecnologias do Backend

- **Node.js 20+** com TypeScript
- **Express.js** para API REST
- **PostgreSQL 15+** com triggers, functions e views
- **Prisma ORM** para acesso ao banco
- **JWT** para autenticação (access + refresh tokens)
- **Bcrypt** para hash de senhas
- **Zod** para validação de dados
- **Multer** para upload de arquivos XML
- **xml2js** para parse de NF-e

### Endpoints da API (40+)

O backend implementa 40+ endpoints REST organizados em:
- Autenticação (login, refresh, logout)
- Empresas (CRUD completo)
- Usuários (CRUD com validações de permissão)
- Permissões (gestão de roles)
- Cargos e Departamentos
- Produtos/Estoque (com alertas)
- Categorias dinâmicas
- Movimentações (entrada/saída com validação)
- Notas Fiscais (upload XML + download)
- Tickets/Requisições (com aprovação)
- Relatórios (geração JSON)
- Logs de Auditoria (protegidos contra exclusão)
- Dashboard (estatísticas)

Veja detalhes completos em `BACKEND_PROMPT_COMPLETO.md`

### Segurança Implementada

✅ JWT com access token (8h) e refresh token (7d)
✅ Hash de senhas com bcrypt (salt: 10)
✅ Helmet para headers HTTP seguros
✅ CORS configurável
✅ Rate limiting (100 req/15min)
✅ Validação Zod em todas as rotas
✅ Logs de auditoria protegidos (trigger no banco)
✅ Filtro automático por empresa
✅ Prevenir usuário alterar próprio cargo
✅ Transações Prisma onde necessário
✅ Triggers no banco para validação de estoque

### Regras de Negócio Implementadas

- Login aceita email OU ID de usuário
- Multi-empresa com isolamento total de dados
- Validação automática de estoque antes de saídas
- Movimentação automática ao aprovar requisições
- Alertas automáticos de estoque baixo
- Upload e parse de XML (NF-e)
- Geração de relatórios em JSON
- Logs de auditoria imutáveis
- Usuário não pode alterar próprio cargo ou permissão

## Autores

- Desenvolvido para WorkBox System

## Versão

1.0.0 - Versão inicial completa
