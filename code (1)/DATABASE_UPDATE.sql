-- WorkBox - Script de Atualização do Banco de Dados
-- Execute este script para adicionar as colunas faltantes

BEGIN;

-- Adicionar colunas para categoria e produto nas requisições (tickets)
ALTER TABLE public.tickets 
ADD COLUMN IF NOT EXISTS id_categoria_produto INTEGER,
ADD COLUMN IF NOT EXISTS id_produto INTEGER,
ADD COLUMN IF NOT EXISTS quantidade INTEGER DEFAULT 1;

-- Adicionar constraint para categoria
ALTER TABLE public.tickets
ADD CONSTRAINT fk_ticket_categoria FOREIGN KEY (id_categoria_produto)
    REFERENCES public.categorias_produtos (id_categoria) ON DELETE SET NULL;

-- Adicionar constraint para produto
ALTER TABLE public.tickets
ADD CONSTRAINT fk_ticket_produto FOREIGN KEY (id_produto)
    REFERENCES public.estoque_produtos (id_produto) ON DELETE SET NULL;

-- Adicionar comentários
COMMENT ON COLUMN public.tickets.id_categoria_produto IS 'Categoria do produto solicitado na requisição de patrimônio';
COMMENT ON COLUMN public.tickets.id_produto IS 'Produto específico solicitado na requisição de patrimônio';
COMMENT ON COLUMN public.tickets.quantidade IS 'Quantidade solicitada do produto';

COMMIT;
