-- Create inquiries table to capture leads from the contact form
CREATE TABLE IF NOT EXISTS inquiries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    company TEXT,
    service TEXT,
    message TEXT NOT NULL
);

-- Enable Row Level Security (RLS)
ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;

-- Allow public anonymous inserts (for visitors submitting contact form)
CREATE POLICY "Allow public inserts" ON inquiries
    FOR INSERT 
    TO anon
    WITH CHECK (true);

-- Allow authenticated users to view submissions
CREATE POLICY "Allow authenticated read" ON inquiries
    FOR SELECT
    TO authenticated
    USING (true);
