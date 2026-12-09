CREATE TABLE public.project_inquiries (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 created_at timestamptz NOT NULL DEFAULT now(),
 name text NOT NULL,
 email text NOT NULL,
 phone text NOT NULL DEFAULT '',
 services text[] NOT NULL,
 budget text NOT NULL,
 details text NOT NULL
);
GRANT ALL ON public.project_inquiries TO service_role;
ALTER TABLE public.project_inquiries ENABLE ROW LEVEL SECURITY;
COMMENT ON TABLE public.project_inquiries IS 'Private project requests. Server-only insert after input validation; no public read, update, or delete access.';