-- Analytics inserts: bind user_id to caller
DROP POLICY IF EXISTS "Anyone can insert page views" ON public.page_views;
CREATE POLICY "Anyone can insert page views" ON public.page_views FOR INSERT TO anon, authenticated
WITH CHECK ((user_id IS NULL OR user_id = (select auth.uid())) AND length(session_id) BETWEEN 1 AND 100 AND length(page_name) BETWEEN 1 AND 200);

DROP POLICY IF EXISTS "Anyone can insert events" ON public.app_events;
CREATE POLICY "Anyone can insert events" ON public.app_events FOR INSERT TO anon, authenticated
WITH CHECK ((user_id IS NULL OR user_id = (select auth.uid())) AND length(session_id) BETWEEN 1 AND 100 AND length(event_name) BETWEEN 1 AND 100);

-- Promoter visits are updated only by the backend function
DROP POLICY IF EXISTS "Anyone can update visits" ON public.promoter_visits;

-- Visitor sessions: only update anonymous rows or your own
DROP POLICY IF EXISTS "Anyone can update sessions" ON public.visitor_sessions;
CREATE POLICY "Anyone can update sessions" ON public.visitor_sessions FOR UPDATE TO anon, authenticated
USING (user_id IS NULL OR user_id = (select auth.uid()))
WITH CHECK (user_id IS NULL OR user_id = (select auth.uid()));

-- Shared routes: creator must be caller
DROP POLICY IF EXISTS "Anyone can create shared routes" ON public.shared_routes;
CREATE POLICY "Anyone can create shared routes" ON public.shared_routes FOR INSERT TO anon, authenticated
WITH CHECK ((created_by IS NULL OR created_by = (select auth.uid())) AND length(code) BETWEEN 4 AND 32);

-- Follows: signed-in users only
DROP POLICY IF EXISTS "Users can view follows" ON public.user_follows;
CREATE POLICY "Users can view follows" ON public.user_follows FOR SELECT TO authenticated
USING ((select auth.uid()) IS NOT NULL);

-- Likes: only for posts the viewer can see
DROP POLICY IF EXISTS "Anyone can view likes" ON public.street_spotted_likes;
CREATE POLICY "Anyone can view likes" ON public.street_spotted_likes FOR SELECT TO anon, authenticated
USING (post_id IN (SELECT id FROM public.street_spotted_posts));

-- Contact forms: basic validation
DROP POLICY IF EXISTS "Anyone can submit contact forms" ON public.contact_submissions;
CREATE POLICY "Anyone can submit contact forms" ON public.contact_submissions FOR INSERT TO anon, authenticated
WITH CHECK (length(name) BETWEEN 1 AND 200 AND length(email) BETWEEN 3 AND 320 AND length(message) BETWEEN 1 AND 10000 AND coalesce(is_resolved,false) = false);

-- Storage: brand images (owner or admin)
DROP POLICY IF EXISTS "Authenticated users can upload brand images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can update brand images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can delete brand images" ON storage.objects;
CREATE POLICY "Authenticated users can upload brand images" ON storage.objects FOR INSERT TO authenticated
WITH CHECK (bucket_id = 'brand-images' AND (owner_id = (select auth.uid())::text OR public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Owners or admins can update brand images" ON storage.objects FOR UPDATE TO authenticated
USING (bucket_id = 'brand-images' AND (owner_id = (select auth.uid())::text OR public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Owners or admins can delete brand images" ON storage.objects FOR DELETE TO authenticated
USING (bucket_id = 'brand-images' AND (owner_id = (select auth.uid())::text OR public.has_role((select auth.uid()), 'admin')));

-- Storage: drop images (admin only)
DROP POLICY IF EXISTS "Authenticated users can upload drop images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can update drop images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can delete drop images" ON storage.objects;
CREATE POLICY "Admins can upload drop images" ON storage.objects FOR INSERT TO authenticated
WITH CHECK (bucket_id = 'drop-images' AND public.has_role((select auth.uid()), 'admin'));
CREATE POLICY "Admins can update drop images" ON storage.objects FOR UPDATE TO authenticated
USING (bucket_id = 'drop-images' AND public.has_role((select auth.uid()), 'admin'));
CREATE POLICY "Admins can delete drop images" ON storage.objects FOR DELETE TO authenticated
USING (bucket_id = 'drop-images' AND public.has_role((select auth.uid()), 'admin'));

-- Storage: street spotted uploads into own folder
DROP POLICY IF EXISTS "Authenticated users can upload street spotted images" ON storage.objects;
CREATE POLICY "Users can upload own street spotted images" ON storage.objects FOR INSERT TO authenticated
WITH CHECK (bucket_id = 'street-spotted' AND (storage.foldername(name))[1] = (select auth.uid())::text);