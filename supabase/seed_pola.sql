-- =====================================================================
-- Konto Poli Guz z pełnym dostępem.
-- Uruchom PO schema.sql (SQL Editor → New query → Run).
-- Skrypt jest idempotentny: jeśli konto już istnieje, tylko nada plan Pełny.
--
-- Po pierwszym zalogowaniu zmień hasło w panelu ucznia – hasło z tego pliku
-- padło w rozmowie i jest zapisane w repozytorium.
-- Alternatywa bez SQL na tabelach auth: scripts/create-pola.mjs (oficjalne API).
-- =====================================================================
do $$
declare
  v_email text := 'mmszydlowskii@gmail.com';
  v_pass  text := 'Lolek123!';
  v_uid   uuid;
begin
  select id into v_uid from auth.users where email = v_email;

  if v_uid is null then
    v_uid := gen_random_uuid();

    insert into auth.users (
      instance_id, id, aud, role, email, encrypted_password,
      email_confirmed_at, raw_app_meta_data, raw_user_meta_data,
      created_at, updated_at,
      confirmation_token, recovery_token, email_change, email_change_token_new
    ) values (
      '00000000-0000-0000-0000-000000000000', v_uid, 'authenticated', 'authenticated',
      v_email, extensions.crypt(v_pass, extensions.gen_salt('bf')),
      now(),
      '{"provider":"email","providers":["email"]}'::jsonb,
      jsonb_build_object('full_name','Pola Guz','parent_email',v_email),
      now(), now(),
      '', '', '', ''
    );

    insert into auth.identities (
      id, user_id, provider_id, identity_data, provider, last_sign_in_at, created_at, updated_at
    ) values (
      gen_random_uuid(), v_uid, v_uid::text,
      jsonb_build_object('sub', v_uid::text, 'email', v_email, 'email_verified', true),
      'email', now(), now(), now()
    );
  end if;

  -- profil tworzy trigger z schema.sql; tu nadajemy pełny dostęp bez limitu czasu
  insert into public.profiles (id, email, full_name, plan, plan_until, report_to)
  values (v_uid, v_email, 'Pola Guz', 'full', null, v_email)
  on conflict (id) do update
    set full_name = 'Pola Guz', plan = 'full', plan_until = null, report_to = v_email;
end $$;

-- Sprawdzenie:
select p.email, p.full_name, p.plan, p.plan_until, p.report_to
from public.profiles p where p.email = 'mmszydlowskii@gmail.com';
