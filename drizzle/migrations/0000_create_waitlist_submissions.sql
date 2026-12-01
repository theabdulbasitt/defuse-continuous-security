CREATE TABLE public.waitlist_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  queue_number bigint GENERATED ALWAYS AS IDENTITY,
  email text NOT NULL UNIQUE,
  company text NOT NULL,
  role text NOT NULL CHECK (role IN ('founder', 'security', 'engineering', 'other')),
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT ALL ON public.waitlist_submissions TO service_role;
GRANT USAGE, SELECT ON SEQUENCE public.waitlist_submissions_queue_number_seq TO service_role;

ALTER TABLE public.waitlist_submissions ENABLE ROW LEVEL SECURITY;