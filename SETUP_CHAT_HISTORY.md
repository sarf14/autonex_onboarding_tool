# Setup Chat History Table

The `chat_messages` table is required for mentors to view their mentees' chat history. If you're seeing an error about the table not existing, follow these steps:

## Option 1: Run SQL in Supabase Dashboard (Recommended)

1. Go to your Supabase project dashboard
2. Navigate to **SQL Editor**
3. Copy and paste the contents of `CREATE_CHAT_MESSAGES_TABLE.sql`
4. Click **Run** to execute the SQL

## Option 2: Use Supabase CLI

If you have Supabase CLI installed:

```bash
cd backend
supabase db push
```

Or run the migration directly:

```bash
supabase migration up
```

## Option 3: Run Migration File Directly

The migration file is located at:
```
backend/supabase/migrations/002_add_chat_messages.sql
```

Run this SQL file in your database.

## Verify Table Creation

After running the SQL, verify the table exists:

```sql
SELECT * FROM chat_messages LIMIT 1;
```

If this query runs without error, the table is created successfully.

## What This Table Does

- Stores chat messages between trainees and the support assistant
- Messages automatically expire after 1 day (based on `expiresAt` field)
- Mentors can view chat history of their assigned mentees
- Indexes are created for efficient queries

## Mentor Access

Once the table is created:
- Mentors can view chat history via `/api/chat/history/:traineeId`
- Mentors can view all their mentees' chat history via `/api/chat/history`
- Only mentors assigned to a trainee (or admins) can view that trainee's chat history

## Troubleshooting

If you still see errors after creating the table:
1. Make sure you're connected to the correct database
2. Check that the `users` table exists (chat_messages references it)
3. Verify your Supabase connection settings in `backend/.env`
4. Restart your backend server after creating the table
