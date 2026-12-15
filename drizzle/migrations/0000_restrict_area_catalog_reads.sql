CREATE FUNCTION public.my_group_area_ids()
RETURNS SETOF uuid
LANGUAGE sql STABLE SECURITY DEFINER
SET search_path = public
AS $$
  SELECT DISTINCT p.area_id
  FROM public.programs p
  JOIN public.levels l ON l.program_id = p.id
  JOIN public.courses c ON c.level_id = l.id
  JOIN public.groups g ON g.course_id = c.id
  WHERE g.id IN (SELECT public.my_group_ids())
$$;
REVOKE ALL ON FUNCTION public.my_group_area_ids() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.my_group_area_ids() TO authenticated, service_role;
COMMENT ON FUNCTION public.my_group_area_ids() IS 'Returns only areas linked to the caller teaching, enrollment or guardian groups; avoids recursive catalog policies.';
ALTER POLICY "public read" ON public.areas TO anon USING (active);
ALTER POLICY "auth read" ON public.areas TO authenticated USING (
  active
  OR (SELECT public.has_role((SELECT auth.uid()), 'admin'::public.app_role))
  OR id IN (SELECT public.my_group_area_ids())
);