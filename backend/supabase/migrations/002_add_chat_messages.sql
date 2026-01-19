-- Create chat_messages table for storing chat history
-- Messages expire after 1 day (expiresAt field)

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
