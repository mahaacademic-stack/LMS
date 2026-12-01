-- Drop the problematic admin policy that causes recursion
DROP POLICY IF EXISTS "Admins can read all roles" ON public.user_roles;

-- The "Users can read own roles" policy is sufficient
-- We don't need a separate admin policy that causes recursion

-- If we need admins to see all roles, we should handle it in the application layer
-- or use a different approach that doesn't query the same table