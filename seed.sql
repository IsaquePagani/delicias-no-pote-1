-- ============================================================================
-- Delícias no Pote — Dados iniciais
-- Rode DEPOIS do schema.sql. É seguro rodar de novo: o script limpa antes.
-- Preços: bolo de pote R$ 15,00 e mousse R$ 10,00 (valores da planilha de preços).
-- As fotos ficam em /public/produtos; depois você pode trocá-las pelo painel /admin.
-- ============================================================================

truncate table public.products restart identity;
truncate table public.promotions restart identity;

insert into public.products (title, description, price, category, image_url, is_available, is_featured) values
  ('Bolo de Pote de Cenoura',
   'Camadas de bolo de cenoura fofinho com cobertura cremosa de chocolate e granulado.',
   15.00, 'bolos', '/produtos/bolo-cenoura.jpg', true, true),
  ('Bolo de Pote Chocolate com Ninho',
   'Massa de chocolate intercalada com creme de leite Ninho e finalizada com coco.',
   15.00, 'bolos', '/produtos/bolo-chocolate-ninho.jpg', true, true),
  ('Mousse de Maracujá',
   'Mousse cremosa de maracujá coberta com a polpa da fruta, azedinha na medida.',
   10.00, 'mousses', '/produtos/mousse-maracuja.jpg', true, false),
  ('Mousse de Limão',
   'Mousse leve e aveludada de limão, finalizada com raspas por cima.',
   10.00, 'mousses', '/produtos/mousse-limao.jpg', true, false),
  ('Bolo de Pote de Chocolate',
   'Massa de chocolate fofinha em camadas com creme de chocolate e cobertura cremosa.',
   15.00, 'bolos', null, true, false),
  ('Bolo de Pote de Oreo',
   'Camadas de massa de chocolate e creme branco com pedacinhos de biscoito Oreo.',
   15.00, 'bolos', null, true, false),
  ('Bolo de Pote de Morango',
   'Massa branca fofinha com creme e morangos frescos em cada camada.',
   15.00, 'bolos', null, true, false),
  ('Bolo de Pote de Ninho',
   'Massa branca com creme de leite Ninho bem cremoso, no ponto certo de doçura.',
   15.00, 'bolos', null, true, false),
  ('Mousse de Chocolate',
   'Mousse aerado e cremoso de chocolate, geladinho e bem chocolatudo.',
   10.00, 'mousses', null, true, false);

-- Avisos por dia da semana (aparecem no banner "Hoje"). Cadastre pelo /admin.
