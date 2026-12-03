-- ============================================================================
-- Delícias no Pote — Novos produtos (bolos de pote e mousse de chocolate)
-- SOMENTE INSERE: não apaga nada e não duplica se rodar de novo.
-- Rode no Supabase: SQL Editor > New Query > Run.
-- As fotos podem ser enviadas depois pelo painel /admin (editar produto).
-- ============================================================================

insert into public.products (title, description, price, category, image_url, is_available, is_featured)
select v.title, v.description, v.price, v.category, null, true, false
from (values
  ('Bolo de Pote de Chocolate', 'Massa de chocolate fofinha em camadas com creme de chocolate e cobertura cremosa.', 15, 'bolos'),
  ('Bolo de Pote de Oreo', 'Camadas de massa de chocolate e creme branco com pedacinhos de biscoito Oreo.', 15, 'bolos'),
  ('Bolo de Pote de Morango', 'Massa branca fofinha com creme e morangos frescos em cada camada.', 15, 'bolos'),
  ('Bolo de Pote de Ninho', 'Massa branca com creme de leite Ninho bem cremoso, no ponto certo de doçura.', 15, 'bolos'),
  ('Mousse de Chocolate', 'Mousse aerado e cremoso de chocolate, geladinho e bem chocolatudo.', 10, 'mousses')
) as v(title, description, price, category)
where not exists (select 1 from public.products p where p.title = v.title);
