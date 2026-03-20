# Supabase Setup Guide for Streak100

This guide will help you set up Supabase as the database for your Streak100 project.

## Step 1: Create a Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Sign up or log in
3. Click "New Project"
4. Fill in the details:
   - **Name**: streak100
   - **Database Password**: Choose a strong password (save this!)
   - **Region**: Choose closest to your users
5. Click "Create new project" and wait for it to initialize (~2 minutes)

## Step 2: Get Your API Credentials

1. In your Supabase project dashboard, click on the **Settings** icon (gear) in the sidebar
2. Go to **API** section
3. You'll need two values:
   - **Project URL**: `https://xxxxx.supabase.co`
   - **service_role key** (under "Project API keys" → "service_role")
     - ⚠️ **Important**: Use the `service_role` key, NOT the `anon` key
     - The service_role key bypasses Row Level Security (needed for server-side operations)

## Step 3: Update Environment Variables

1. Open `streak100-project/server/.env`
2. Update these values:

```env
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_SERVICE_KEY=your-service-role-key-here
```

Replace with your actual values from Step 2.

## Step 4: Run the Database Schema

1. In your Supabase project dashboard, click on the **SQL Editor** icon in the sidebar
2. Click "New query"
3. Open the file `streak100-project/server/database/schema.sql`
4. Copy ALL the contents
5. Paste into the Supabase SQL Editor
6. Click "Run" (or press Ctrl+Enter)
7. You should see "Success. No rows returned" - this is correct!

## Step 5: Verify Tables Were Created

1. Click on the **Table Editor** icon in the sidebar
2. You should see these tables:
   - users
   - challenges
   - challenge_participants
   - location_history
   - badges
   - friendships
   - friend_requests
   - messages
   - group_messages
   - group_message_likes

## Step 6: Configure Row Level Security (Optional but Recommended)

By default, the tables are accessible with the service_role key. For production, you should enable Row Level Security (RLS):

1. Go to **Authentication** → **Policies**
2. For each table, you can add policies to restrict access
3. Example policy for `users` table:
   ```sql
   -- Users can only read their own data
   CREATE POLICY "Users can view own data" ON users
     FOR SELECT USING (auth.uid() = id);
   ```

For development, you can skip this step since we're using the service_role key.

## Step 7: Start Your Server

```bash
cd streak100-project/server
npm run dev
```

You should see:
```
✅ Supabase connected
🚀 Server running on port 5000
```

## Step 8: Test the API

Try registering a user:

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123"
  }'
```

You should get back a token and user object!

## Troubleshooting

### Error: "Missing Supabase environment variables"
- Make sure you've updated `.env` with your actual Supabase URL and service_role key
- Restart the server after updating `.env`

### Error: "relation 'users' does not exist"
- You haven't run the schema.sql file yet
- Go back to Step 4 and run the SQL schema

### Error: "Invalid API key"
- Make sure you're using the **service_role** key, not the anon key
- Check that you copied the entire key (they're quite long)

### Tables not showing in Table Editor
- The schema.sql might have had an error
- Check the SQL Editor for error messages
- Try running the schema again

## Viewing Your Data

You can view and edit data directly in Supabase:

1. Click **Table Editor** in the sidebar
2. Select a table (e.g., `users`)
3. You'll see all rows in a spreadsheet-like interface
4. You can add, edit, or delete rows directly here

## Next Steps

- Set up Row Level Security policies for production
- Enable email authentication in Supabase (optional)
- Set up database backups
- Monitor usage in the Supabase dashboard

## Migration from MongoDB

If you had data in MongoDB, you'll need to:
1. Export data from MongoDB
2. Transform it to match the PostgreSQL schema
3. Import into Supabase using the Table Editor or SQL

The main differences:
- MongoDB uses `_id`, Supabase uses `id` (UUID)
- Nested documents (like participants array) are now separate tables with foreign keys
- Dates are stored as TIMESTAMP instead of Date objects

## Support

- Supabase Docs: https://supabase.com/docs
- Supabase Discord: https://discord.supabase.com
- GitHub Issues: https://github.com/supabase/supabase/issues
