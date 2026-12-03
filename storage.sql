-- ============================================================================
-- Delícias no Pote — Armazenamento de imagens dos produtos
-- Rode no SQL Editor DEPOIS do schema.sql.
-- Cria o bucket público "products" e libera upload/edição só para logados.
-- ============================================================================

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'products',
  'products',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/avif']
)
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

-- Leitura pública: o site precisa mostrar as fotos sem login
drop policy if exists "products_images_read_public" on storage.objects;
create policy "products_images_read_public"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'products');

-- Upload apenas de quem está autenticado no painel
drop policy if exists "products_images_insert_auth" on storage.objects;
create policy "products_images_insert_auth"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'products');

drop policy if exists "products_images_update_auth" on storage.objects;
create policy "products_images_update_auth"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'products')
  with check (bucket_id = 'products');

drop policy if exists "products_images_delete_auth" on storage.objects;
create policy "products_images_delete_auth"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'products');
