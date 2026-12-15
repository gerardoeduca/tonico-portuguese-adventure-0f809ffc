CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (NEW.id, coalesce(NEW.email,''), coalesce(NEW.raw_user_meta_data->>'full_name',''))
  ON CONFLICT (id) DO UPDATE SET email = EXCLUDED.email;
  IF NEW.email_confirmed_at IS NOT NULL AND lower(NEW.email) IN ('gerardoleytoneduca@gmail.com','geraleyt@gmail.com') THEN
    INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'admin') ON CONFLICT DO NOTHING;
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER school_account_created AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
CREATE TRIGGER school_account_verified AFTER UPDATE OF email_confirmed_at, email ON auth.users FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();