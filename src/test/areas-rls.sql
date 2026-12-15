-- Run through Lovable's migration tool; all fixture rows roll back.
DO $$
BEGIN
  BEGIN
    INSERT INTO public.areas (id, name, slug, active) VALUES
      ('c7a70100-0000-4000-8000-000000000001', 'RLS active fixture', 'rls-active-fixture', true),
      ('c7a70100-0000-4000-8000-000000000002', 'RLS inactive fixture', 'rls-inactive-fixture', false);

    SET LOCAL ROLE anon;
    IF (SELECT count(*) FROM public.areas WHERE id IN
      ('c7a70100-0000-4000-8000-000000000001', 'c7a70100-0000-4000-8000-000000000002')) <> 1
      OR NOT EXISTS (SELECT 1 FROM public.areas WHERE id = 'c7a70100-0000-4000-8000-000000000001') THEN
      RAISE EXCEPTION 'Visitors must see active areas only';
    END IF;
    RESET ROLE;

    PERFORM set_config('request.jwt.claims', '{"sub":"c7a70100-0000-4000-8000-000000000099","role":"authenticated"}', true);
    SET LOCAL ROLE authenticated;
    IF (SELECT count(*) FROM public.areas WHERE id IN
      ('c7a70100-0000-4000-8000-000000000001', 'c7a70100-0000-4000-8000-000000000002')) <> 1
      OR NOT EXISTS (SELECT 1 FROM public.areas WHERE id = 'c7a70100-0000-4000-8000-000000000001') THEN
      RAISE EXCEPTION 'Unrelated signed-in users must see active areas only';
    END IF;
    IF EXISTS (SELECT 1 FROM public.my_group_area_ids()) THEN
      RAISE EXCEPTION 'Unrelated users must not receive group areas';
    END IF;
    RESET ROLE;
    RAISE EXCEPTION USING ERRCODE = 'ZX001', MESSAGE = 'Rollback successful fixtures';
  EXCEPTION WHEN SQLSTATE 'ZX001' THEN
    NULL;
  END;
END;
$$;