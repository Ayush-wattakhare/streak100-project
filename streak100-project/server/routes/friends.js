const express = require('express');
const router = express.Router();
const supabase = require('../config/supabase');
const auth = require('../middleware/auth');

// GET /api/friends - Get friends list
router.get('/', auth, async (req, res) => {
  try {
    const { data: friendships, error } = await supabase
      .from('friendships')
      .select(`
        friend:users!friendships_friend_id_fkey(id, username, email, level)
      `)
      .eq('user_id', req.user.id);

    if (error) throw error;
    
    const friends = friendships.map(f => f.friend);
    res.json(friends);
  } catch (err) {
    console.error('Get friends error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/friends/request/:userId - Send friend request
router.post('/request/:userId', auth, async (req, res) => {
  try {
    if (req.params.userId === req.user.id) {
      return res.status(400).json({ message: 'Cannot send request to yourself' });
    }

    // Check if request already exists
    const { data: existing } = await supabase
      .from('friend_requests')
      .select('id')
      .or(`and(from_user_id.eq.${req.user.id},to_user_id.eq.${req.params.userId}),and(from_user_id.eq.${req.params.userId},to_user_id.eq.${req.user.id})`)
      .single();

    if (existing) {
      return res.status(400).json({ message: 'Request already exists' });
    }

    // Create request
    const { data: request, error } = await supabase
      .from('friend_requests')
      .insert([{
        from_user_id: req.user.id,
        to_user_id: req.params.userId,
      }])
      .select()
      .single();

    if (error) throw error;
    res.status(201).json(request);
  } catch (err) {
    console.error('Send friend request error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// PUT /api/friends/request/:id/accept - Accept friend request
router.put('/request/:id/accept', auth, async (req, res) => {
  try {
    // Get request
    const { data: request, error: getError } = await supabase
      .from('friend_requests')
      .select('*')
      .eq('id', req.params.id)
      .single();

    if (getError || !request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    if (request.to_user_id !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    // Update request status
    await supabase
      .from('friend_requests')
      .update({ status: 'accepted' })
      .eq('id', req.params.id);

    // Add to friendships (both directions)
    await supabase
      .from('friendships')
      .insert([
        { user_id: request.from_user_id, friend_id: request.to_user_id },
        { user_id: request.to_user_id, friend_id: request.from_user_id },
      ]);

    res.json({ message: 'Friend request accepted' });
  } catch (err) {
    console.error('Accept friend request error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// PUT /api/friends/request/:id/reject - Reject friend request
router.put('/request/:id/reject', auth, async (req, res) => {
  try {
    const { data: request } = await supabase
      .from('friend_requests')
      .select('to_user_id')
      .eq('id', req.params.id)
      .single();

    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    if (request.to_user_id !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await supabase
      .from('friend_requests')
      .update({ status: 'rejected' })
      .eq('id', req.params.id);

    res.json({ message: 'Friend request rejected' });
  } catch (err) {
    console.error('Reject friend request error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/friends/requests - Get pending requests
router.get('/requests', auth, async (req, res) => {
  try {
    const { data: requests, error } = await supabase
      .from('friend_requests')
      .select(`
        *,
        from_user:users!friend_requests_from_user_id_fkey(id, username, email)
      `)
      .eq('to_user_id', req.user.id)
      .eq('status', 'pending');

    if (error) throw error;
    res.json(requests);
  } catch (err) {
    console.error('Get requests error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/users/search - Search users
router.get('/search', auth, async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) return res.json([]);

    const { data: users, error } = await supabase
      .from('users')
      .select('id, username, email, level')
      .or(`username.ilike.%${q}%,email.ilike.%${q}%`)
      .neq('id', req.user.id)
      .limit(10);

    if (error) throw error;
    res.json(users);
  } catch (err) {
    console.error('Search users error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
