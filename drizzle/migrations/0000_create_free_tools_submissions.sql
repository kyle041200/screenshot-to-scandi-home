CREATE TABLE public.free_tools_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name TEXT NOT NULL,
  email TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT ALL ON public.free_tools_submissions TO service_role;

ALTER TABLE public.free_tools_submissions ENABLE ROW LEVEL SECURITY;