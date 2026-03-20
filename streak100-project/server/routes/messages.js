const express = require('express');
const router = express.Router();
const supabase = require('../config/supabase');
const auth = require('../middleware/auth');

// GET /api/messages/:friendId - Get DM history
router.get('/:friendId', auth, async (req, res) => {
  try {
    const { data: messages, error } = await supabase
      .from('messages')
      .select(`
        *,
        from_user:users!messages_from_user_id_fkey(id, username),
        to_user:users!messages_to_user_id_fkey(id, username)
      `)
      .or(`and(from_user_id.eq.${req.user.id},to_user_id.eq.${req.params.friendId}),and(from_user_id.eq.${req.params.friendId},to_user_id.eq.${req.user.id})`)
      .order('created_at', { ascending: true })
      .limit(100);

    if (error) throw error;
    res.json(messages);
  } catch (err) {
    console.error('Get messages error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/messages/:friendId - Send DM
router.post('/:friendId', auth, async (req, res) => {
  try {
    const { text } = req.body;
    
    const { data: message, error } = await supabase
      .from('messages')
      .insert([{
        from_user_id: req.user.id,
        to_user_id: req.params.friendId,
        text,
      }])
      .select(`
        *,
        from_user:users!messages_from_user_id_fkey(id, username),
        to_user:users!messages_to_user_id_fkey(id, username)
      `)
      .single();

    if (error) throw error;
    res.status(201).json(message);
  } catch (err) {
    console.error('Send message error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// PUT /api/messages/:id/read - Mark as read
router.put('/:id/read', auth, async (req, res) => {
  try {
    const { data: message, error: getError } = await supabase
      .from('messages')
      .select('to_user_id')
      .eq('id', req.params.id)
      .single();

    if (getError || !message) {
      return res.status(404).json({ message: 'Message not found' });
    }

    if (message.to_user_id !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const { data: updated, error } = await supabase
      .from('messages')
      .update({ read: true })
      .eq('id', req.params.id)
      .select()
      .single();

    if (error) throw error;
    res.json(updated);
  } catch (err) {
    console.error('Mark read error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/messages - Get all conversations
router.get('/', auth, async (req, res) => {
  try {
    const { data: messages, error } = await supabase
      .from('messages')
      .select(`
        *,
        from_user:users!messages_from_user_id_fkey(id, username),
        to_user:users!messages_to_user_id_fkey(id, username)
      `)
      .or(`from_user_id.eq.${req.user.id},to_user_id.eq.${req.user.id}`)
      .order('created_at', { ascending: false });

    if (error) throw error;

    // Group by conversation
    const conversations = {};
    messages.forEach(msg => {
      const otherId = msg.from_user_id === req.user.id ? msg.to_user_id : msg.from_user_id;
      if (!conversations[otherId]) {
        conversations[otherId] = {
          user: msg.from_user_id === req.user.id ? msg.to_user : msg.from_user,
          lastMessage: msg,
          unread: 0,
        };
      }
      if (!msg.read && msg.to_user_id === req.user.id) {
        conversations[otherId].unread++;
      }
    });

    res.json(Object.values(conversations));
  } catch (err) {
    console.error('Get conversations error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
