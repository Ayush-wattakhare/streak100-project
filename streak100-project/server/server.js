const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const dotenv = require('dotenv');
const http = require('http');
const { Server } = require('socket.io');
const supabase = require('./config/supabase');

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: process.env.CLIENT_URL || 'http://localhost:5173', methods: ['GET','POST'] }
});

// ── Middleware ─────────────────────────────────────────────
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json({ limit: '10mb' }));

// ── Routes ─────────────────────────────────────────────────
app.use('/api/auth',       require('./routes/auth'));
app.use('/api/challenges', require('./routes/challenges'));
app.use('/api/friends',    require('./routes/friends'));
app.use('/api/messages',   require('./routes/messages'));
app.use('/api/analytics',  require('./routes/analytics'));

// ── Health check ───────────────────────────────────────────
app.get('/health', (req, res) => res.json({ status: 'ok', timestamp: new Date() }));

// ── Socket.io ──────────────────────────────────────────────
const onlineUsers = new Map();
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('join', (userId) => {
    onlineUsers.set(userId, socket.id);
    socket.broadcast.emit('user_online', { userId });
  });

  socket.on('send_message', ({ to, message }) => {
    const toSocketId = onlineUsers.get(to);
    if (toSocketId) io.to(toSocketId).emit('receive_message', message);
  });

  socket.on('typing', ({ to, isTyping }) => {
    const toSocketId = onlineUsers.get(to);
    if (toSocketId) io.to(toSocketId).emit('typing', { isTyping });
  });

  socket.on('disconnect', () => {
    for (const [userId, socketId] of onlineUsers.entries()) {
      if (socketId === socket.id) {
        onlineUsers.delete(userId);
        socket.broadcast.emit('user_offline', { userId });
        break;
      }
    }
  });
});

// ── Supabase Connection Test + Start ──────────────────────
(async () => {
  try {
    // Test Supabase connection
    const { data, error } = await supabase.from('users').select('count').limit(1);
    if (error && error.code !== 'PGRST116') { // PGRST116 = table doesn't exist yet
      console.error('❌ Supabase connection error:', error.message);
      console.log('💡 Make sure to:');
      console.log('   1. Create a Supabase project at https://supabase.com');
      console.log('   2. Run the schema.sql file in the SQL Editor');
      console.log('   3. Update SUPABASE_URL and SUPABASE_SERVICE_KEY in .env');
    } else {
      console.log('✅ Supabase connected');
    }
    
    const PORT = process.env.PORT || 5000;
    server.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  } catch (err) {
    console.error('Server startup error:', err);
    process.exit(1);
  }
})();
