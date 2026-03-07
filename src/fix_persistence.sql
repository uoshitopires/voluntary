-- ============================================================
-- SCRIPT DE CORREÇÃO DEFINITIVA - TABELA configuracoes
-- Execute este código inteiro no SQL Editor do Supabase
-- ============================================================

-- 1. Dropar a tabela antiga (se existir) e recriar com estrutura correta
-- ATENÇÃO: Isso apaga os dados existentes! Se quiser preservá-los, omita esse bloco.

-- Se a tabela NÃO existir ainda, crie-a:
CREATE TABLE IF NOT EXISTS public.configuracoes (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    igreja_id text NOT NULL UNIQUE,
    nome_igreja text DEFAULT '',
    ministerios jsonb DEFAULT '[]'::jsonb,
    funcoes_ministerios jsonb DEFAULT '{}'::jsonb,
    senhas_ministerios jsonb DEFAULT '{}'::jsonb,
    lideres_ministerios jsonb DEFAULT '{}'::jsonb,
    senha_master text DEFAULT '',
    logo_url text,
    email_admin text,
    nome_pastor text,
    nome_admin_principal text,
    whatsapp_admin text,
    atualizado_em timestamp with time zone DEFAULT now()
);

-- 2. Se a tabela JÁ EXISTE mas com colunas erradas (tipo text em vez de jsonb),
-- force a conversão:
ALTER TABLE public.configuracoes
    ALTER COLUMN ministerios TYPE jsonb USING
        CASE
            WHEN ministerios IS NULL THEN '[]'::jsonb
            WHEN ministerios::text = '' THEN '[]'::jsonb
            ELSE ministerios::jsonb
        END;

ALTER TABLE public.configuracoes
    ALTER COLUMN funcoes_ministerios TYPE jsonb USING
        CASE
            WHEN funcoes_ministerios IS NULL THEN '{}'::jsonb
            WHEN funcoes_ministerios::text = '' THEN '{}'::jsonb
            ELSE funcoes_ministerios::jsonb
        END;

ALTER TABLE public.configuracoes
    ALTER COLUMN senhas_ministerios TYPE jsonb USING
        CASE
            WHEN senhas_ministerios IS NULL THEN '{}'::jsonb
            WHEN senhas_ministerios::text = '' THEN '{}'::jsonb
            ELSE senhas_ministerios::jsonb
        END;

ALTER TABLE public.configuracoes
    ALTER COLUMN lideres_ministerios TYPE jsonb USING
        CASE
            WHEN lideres_ministerios IS NULL THEN '{}'::jsonb
            WHEN lideres_ministerios::text = '' THEN '{}'::jsonb
            ELSE lideres_ministerios::jsonb
        END;

-- 3. Garantir índice único no igreja_id (necessário para o upsert funcionar)
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conname = 'configuracoes_igreja_id_key'
    ) THEN
        ALTER TABLE public.configuracoes ADD CONSTRAINT configuracoes_igreja_id_key UNIQUE (igreja_id);
    END IF;
END$$;

-- 4. Habilitar Row Level Security
ALTER TABLE public.configuracoes ENABLE ROW LEVEL SECURITY;

-- 5. Remover políticas antigas e criar a correta
DROP POLICY IF EXISTS "Permitir Tudo" ON public.configuracoes;
DROP POLICY IF EXISTS "Acesso total configuracoes" ON public.configuracoes;

CREATE POLICY "Acesso total configuracoes"
ON public.configuracoes
FOR ALL
USING (true)
WITH CHECK (true);

-- 6. Bucket de storage (para fotos de perfil e logos)
INSERT INTO storage.buckets (id, name, public)
VALUES ('voluntary', 'voluntary', true)
ON CONFLICT (id) DO NOTHING;

-- Políticas de storage
DROP POLICY IF EXISTS "Allow all storage" ON storage.objects;
CREATE POLICY "Allow all storage"
ON storage.objects
FOR ALL
USING (bucket_id = 'voluntary')
WITH CHECK (bucket_id = 'voluntary');
