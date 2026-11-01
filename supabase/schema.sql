-- ==============================================================================
-- Supabase Subscribers Table Schema for MyAgeNow Newsletter
-- ==============================================================================

-- 1. Create subscribers table
CREATE TABLE IF NOT EXISTS public.subscribers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email TEXT NOT NULL UNIQUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    status TEXT DEFAULT 'active' NOT NULL CHECK (status IN ('active', 'unsubscribed', 'bounced')),
    resend_contact_id TEXT
);

-- 2. Create index on email for fast lookups
CREATE INDEX IF NOT EXISTS subscribers_email_idx ON public.subscribers (email);

-- 3. Enable Row Level Security (RLS)
ALTER TABLE public.subscribers ENABLE ROW LEVEL SECURITY;

-- 4. Policy: Allow anon / public inserts with valid email format
CREATE POLICY "Allow anonymous newsletter signups" ON public.subscribers
    FOR INSERT
    TO anon, authenticated
    WITH CHECK (
        email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'
    );

-- 5. Policy: Only service role can read, update, or delete subscribers (admin operations)
CREATE POLICY "Service role full access" ON public.subscribers
    FOR ALL
    TO service_role
    USING (true)
    WITH CHECK (true);
