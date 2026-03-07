-- ==========================================
-- SCRIPT DE CONFIGURAÇÃO SUPABASE STORAGE
-- Projeto: VOLUNTARY
-- ==========================================

-- 1. Criar o Bucket 'voluntary' se ele ainda não existir
INSERT INTO storage.buckets (id, name, public)
VALUES ('voluntary', 'voluntary', true)
ON CONFLICT (id) DO NOTHING;

-- 2. Remover políticas antigas para evitar duplicidade (Opcional/Seguro)
DROP POLICY IF EXISTS "Acesso Público Visualização" ON storage.objects;
DROP POLICY IF EXISTS "Acesso Público Upload" ON storage.objects;
DROP POLICY IF EXISTS "Acesso Público Update" ON storage.objects;
DROP POLICY IF EXISTS "Acesso Público Delete" ON storage.objects;

-- 3. Criar novas políticas de acesso para o bucket 'voluntary'

-- Permitir que qualquer pessoa veja as fotos (Necessário para exibir no App)
CREATE POLICY "Acesso Público Visualização"
ON storage.objects FOR SELECT
USING ( bucket_id = 'voluntary' );

-- Permitir Upload de arquivos (Necessário para Trocar Foto de Perfil e Logo)
CREATE POLICY "Acesso Público Upload"
ON storage.objects FOR INSERT
WITH CHECK ( bucket_id = 'voluntary' );

-- Permitir Atualização (Substituir fotos existentes)
CREATE POLICY "Acesso Público Update"
ON storage.objects FOR UPDATE
USING ( bucket_id = 'voluntary' );

-- Permitir Exclusão (Limpar arquivos se necessário)
CREATE POLICY "Acesso Público Delete"
ON storage.objects FOR DELETE
USING ( bucket_id = 'voluntary' );
