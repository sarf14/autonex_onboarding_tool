-- Run this SQL in your Supabase SQL Editor to create the chat_messages table
-- This table stores chat history between trainees and the support assistant
-- Messages automatically expire after 1 day

-- Enable UUID extension (if not already enabled)
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create chat_messages table
CREATE TABLE IF NOT EXISTS chat_messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  "userId" UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role VARCHAR(20) NOT NULL CHECK (role IN ('user', 'assistant')),
  content TEXT NOT NULL,
  sources JSONB,
  "contextUsed" JSONB,
  "createdAt" TIMESTAMP DEFAULT NOW(),
  "expiresAt" TIMESTAMP NOT NULL
);

-- Create indexes for efficient queries
CREATE INDEX IF NOT EXISTS idx_chat_messages_user_created ON chat_messages("userId", "createdAt");
CREATE INDEX IF NOT EXISTS idx_chat_messages_expires ON chat_messages("expiresAt");

-- Add comment
COMMENT ON TABLE chat_messages IS 'Stores chat messages between trainees and support assistant. Messages expire after 1 day.';

-- Grant permissions (adjust as needed for your setup)
-- ALTER TABLE chat_messages ENABLE ROW LEVEL SECURITY;
-- CREATE POLICY "Mentors can view their mentees' chat history" ON chat_messages
--   FOR SELECT USING (
--     EXISTS (
--       SELECT 1 FROM users 
--       WHERE users.id = chat_messages."userId" 
--       AND users."mentorId" = auth.uid()
--     )
--   );
