# 🔥 Streak100 — Now with Supabase!

Your Streak100 project has been successfully migrated from MongoDB to Supabase (PostgreSQL).

## 🎉 What Changed?

### Database Migration
- ✅ Replaced MongoDB/Mongoose with Supabase (PostgreSQL)
- ✅ All routes updated to use Supabase client
- ✅ Database schema converted to SQL
- ✅ Maintained all original features

### New Files
- `server/config/supabase.js` - Supabase client configuration
- `server/database/schema.sql` - Complete database schema
- `SUPABASE_SETUP.md` - Detailed setup instructions

### Updated Files
- All route files (`auth.js`, `challenges.js`, `friends.js`, `messages.js`, `analytics.js`)
- `server/middleware/auth.js` - Updated for Supabase
- `server/server.js` - Removed MongoDB, added Supabase
- `.env` files - Updated with Supabase credentials

### Removed
- Mongoose models (no longer needed)
- MongoDB dependency

## 🚀 Quick Start

### 1. Set Up Supabase (5 minutes)

Follow the detailed guide in `SUPABASE_SETUP.md`, or quick steps:

1. Create account at [supabase.com](https://supabase.com)
2. Create new project
3. Get your **Project URL** and **service_role key** from Settings → API
4. Run the SQL schema from `server/database/schema.sql` in SQL Editor

### 2. Configure Environment

Update `server/.env`:

```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_KEY=your-service-role-key-here
```

### 3. Start the Server

```bash
cd server
npm run dev
```

You should see:
```
✅ Supabase connected
🚀 Server running on port 5000
```

### 4. Start the Frontend

```bash
cd client
npm run dev
```

Frontend runs on `http://localhost:5173`

## 📊 Database Schema

### Tables Created

1. **users** - User accounts
2. **challenges** - Challenge definitions
3. **challenge_participants** - User participation in challenges
4. **location_history** - GPS check-in locations
5. **badges** - User achievement badges
6. **friendships** - Friend relationships
7. **friend_requests** - Pending friend requests
8. **messages** - Direct messages
9. **group_messages** - Challenge group chat
10. **group_message_likes** - Message likes

### Key Differences from MongoDB

| MongoDB | Supabase (PostgreSQL) |
|---------|----------------------|
| `_id` (ObjectId) | `id` (UUID) |
| Nested documents | Separate tables with foreign keys |
| `participants` array in Challenge | `challenge_participants` table |
| `friends` array in User | `friendships` table |
| No schema enforcement | Strict schema with constraints |

## 🔧 API Endpoints (Unchanged)

All API endpoints work exactly the same:

### Auth
- `POST /api/auth/register` - Register
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user

### Challenges
- `GET /api/challenges` - List challenges
- `POST /api/challenges` - Create challenge
- `GET /api/challenges/:id` - Get challenge
- `PUT /api/challenges/:id` - Update challenge
- `DELETE /api/challenges/:id` - Delete challenge
- `POST /api/challenges/:id/join` - Join challenge
- `POST /api/challenges/:id/checkin` - Check in
- `GET /api/challenges/:id/leaderboard` - Leaderboard
- `GET /api/challenges/:id/chat` - Get messages
- `POST /api/challenges/:id/chat` - Post message
- `PUT /api/challenges/:id/chat/:msgId/like` - Like message

### Friends
- `GET /api/friends` - Get friends
- `POST /api/friends/request/:userId` - Send request
- `PUT /api/friends/request/:id/accept` - Accept request
- `PUT /api/friends/request/:id/reject` - Reject request
- `GET /api/friends/requests` - Pending requests
- `GET /api/users/search?q=` - Search users

### Messages
- `GET /api/messages` - Get conversations
- `GET /api/messages/:friendId` - Get DM history
- `POST /api/messages/:friendId` - Send DM
- `PUT /api/messages/:id/read` - Mark as read

### Analytics
- `GET /api/analytics/dashboard` - Dashboard stats
- `GET /api/analytics/badges` - User badges

## 🎯 Benefits of Supabase

### For Development
- ✅ **Visual Database Editor** - View/edit data in browser
- ✅ **SQL Editor** - Run queries directly
- ✅ **Real-time Subscriptions** - Built-in WebSocket support
- ✅ **Auto-generated API** - REST API for all tables
- ✅ **Authentication** - Built-in auth (can replace JWT)
- ✅ **Storage** - File uploads (for profile pics, etc.)

### For Production
- ✅ **Automatic Backups** - Daily backups included
- ✅ **Scalability** - PostgreSQL scales better than MongoDB
- ✅ **Free Tier** - 500MB database, 2GB bandwidth
- ✅ **Global CDN** - Fast worldwide
- ✅ **Row Level Security** - Fine-grained access control

## 🔐 Security Notes

### Current Setup (Development)
- Using `service_role` key (bypasses RLS)
- JWT authentication handled by Express
- Good for development

### Production Recommendations
1. Enable Row Level Security (RLS) on all tables
2. Consider using Supabase Auth instead of JWT
3. Use `anon` key on frontend with RLS policies
4. Set up database backups
5. Enable SSL enforcement

## 📈 Monitoring

View your database in real-time:

1. Go to Supabase Dashboard
2. **Table Editor** - See all data
3. **SQL Editor** - Run custom queries
4. **Database** → **Roles** - Manage permissions
5. **Logs** - View API logs

## 🐛 Troubleshooting

### Server won't start
```
Error: Missing Supabase environment variables
```
**Solution**: Update `server/.env` with your Supabase credentials

### Tables don't exist
```
Error: relation 'users' does not exist
```
**Solution**: Run `server/database/schema.sql` in Supabase SQL Editor

### Can't connect to Supabase
```
Error: Invalid API key
```
**Solution**: Make sure you're using the **service_role** key, not anon key

## 🔄 Migrating Existing Data

If you have data in MongoDB:

1. Export from MongoDB:
```bash
mongoexport --db streak100 --collection users --out users.json
```

2. Transform data (IDs, nested docs, etc.)

3. Import to Supabase via SQL or Table Editor

## 📚 Resources

- [Supabase Documentation](https://supabase.com/docs)
- [PostgreSQL Tutorial](https://www.postgresql.org/docs/)
- [Supabase JavaScript Client](https://supabase.com/docs/reference/javascript)

## 🎨 Next Steps

1. ✅ Set up Supabase project
2. ✅ Run database schema
3. ✅ Update environment variables
4. ✅ Start server and test
5. 🔲 Add Row Level Security policies
6. 🔲 Set up Supabase Auth (optional)
7. 🔲 Add real-time subscriptions
8. 🔲 Set up file storage for avatars

## 💡 Pro Tips

- Use Supabase Studio (web UI) to explore your data
- Enable database webhooks for notifications
- Use Supabase Edge Functions for serverless logic
- Set up database triggers for automated tasks
- Use Supabase Storage for user uploads

---

**Need help?** Check `SUPABASE_SETUP.md` for detailed setup instructions!
