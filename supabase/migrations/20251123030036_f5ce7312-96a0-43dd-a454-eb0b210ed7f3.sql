-- Fix profiles table RLS policy to prevent public access to personal data
DROP POLICY IF EXISTS "Users can view all profiles" ON profiles;

CREATE POLICY "Authenticated users can view profiles"
ON profiles FOR SELECT
USING (
  auth.role() = 'authenticated' AND (
    auth.uid() = id OR 
    has_role(auth.uid(), 'teacher'::user_role) OR 
    has_role(auth.uid(), 'admin'::user_role)
  )
);