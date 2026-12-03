-- Opcional: cria o usuario do painel /admin direto pelo SQL.
-- ANTES de rodar, troque o e-mail e a senha abaixo. (Ou crie em Authentication > Users.)
create extension if not exists pgcrypto;

do $$
declare
  v_email text := 'TROQUE_PELO_SEU_EMAIL';
  v_password text := 'TROQUE_POR_UMA_SENHA_FORTE';
  v_user_id uuid;
  r record;
begin
  select id into v_user_id from auth.users where email = v_email;

  if v_user_id is not null then
    for r in
      select c.relname as tbl
      from pg_class c
      join pg_namespace n on n.oid = c.relnamespace
      join pg_attribute a on a.attrelid = c.oid
      where n.nspname = 'auth'
        and c.relkind = 'r'
        and a.attname = 'user_id'
        and a.attnum > 0
        and not a.attisdropped
        and c.relname <> 'users'
    loop
      begin
        execute format('delete from auth.%I where user_id = $1', r.tbl) using v_user_id;
      exception when others then
        raise notice 'ignorando auth.%: %', r.tbl, sqlerrm;
      end;
    end loop;

    delete from auth.users where id = v_user_id;
  end if;

  v_user_id := gen_random_uuid();

  insert into auth.users (
    instance_id,
    id,
    aud,
    role,
    email,
    encrypted_password,
    email_confirmed_at,
    created_at,
    updated_at,
    raw_app_meta_data,
    raw_user_meta_data
  )
  values (
    '00000000-0000-0000-0000-000000000000',
    v_user_id,
    'authenticated',
    'authenticated',
    v_email,
    crypt(v_password, gen_salt('bf')),
    now(),
    now(),
    now(),
    '{"provider":"email","providers":["email"]}'::jsonb,
    '{}'::jsonb
  );

  insert into auth.identities (
    id,
    user_id,
    provider_id,
    identity_data,
    provider,
    last_sign_in_at,
    created_at,
    updated_at
  )
  values (
    gen_random_uuid(),
    v_user_id,
    v_user_id::text,
    jsonb_build_object(
      'sub', v_user_id::text,
      'email', v_email,
      'email_verified', true
    ),
    'email',
    now(),
    now(),
    now()
  );
end $$;
