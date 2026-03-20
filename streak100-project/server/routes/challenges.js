const express = require('express');
const router = express.Router();
const supabase = require('../config/supabase');
const auth = require('../middleware/auth');

// GET /api/challenges - List all public challenges
router.get('/', auth, async (req, res) => {
  try {
    const { category, mode, sort, search } = req.query;
    
    let query = supabase
      .from('challenges')
      .select(`
        *,
        creator:users!challenges_creator_id_fkey(id, username),
        participants:challenge_participants(count)
      `)
      .eq('visibility', 'public');
    
    if (category && category !== 'All') query = query.eq('category', category);
    if (mode && mode !== 'All') query = query.eq('mode', mode);
    if (search) query = query.ilike('title', `%${search}%`);

    // Sorting
    if (sort === 'ending') query = query.order('deadline', { ascending: true });
    else query = query.order('created_at', { ascending: false });

    const { data: challenges, error } = await query.limit(50);
    
    if (error) throw error;
    res.json(challenges);
  } catch (err) {
    console.error('Get challenges error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/challenges - Create a challenge
router.post('/', auth, async (req, res) => {
  try {
    const { title, description, emoji, category, mode, visibility, duration, reminderTime, startMode, scheduledStart, requiresLocation } = req.body;
    
    const deadline = new Date();
    deadline.setDate(deadline.getDate() + (duration || 100));

    // Create challenge
    const { data: challenge, error: challengeError } = await supabase
      .from('challenges')
      .insert([{
        title,
        description,
        emoji,
        category,
        mode,
        visibility,
        duration,
        reminder_time: reminderTime,
        start_mode: startMode,
        scheduled_start: scheduledStart,
        requires_location: category === 'Fitness' || requiresLocation,
        creator_id: req.user.id,
        deadline,
      }])
      .select()
      .single();

    if (challengeError) throw challengeError;

    // Add creator as participant
    const { error: participantError } = await supabase
      .from('challenge_participants')
      .insert([{
        challenge_id: challenge.id,
        user_id: req.user.id,
      }]);

    if (participantError) throw participantError;

    res.status(201).json(challenge);
  } catch (err) {
    console.error('Create challenge error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/challenges/:id - Get challenge details
router.get('/:id', auth, async (req, res) => {
  try {
    const { data: challenge, error } = await supabase
      .from('challenges')
      .select(`
        *,
        creator:users!challenges_creator_id_fkey(id, username, email),
        participants:challenge_participants(
          *,
          user:users(id, username, email, level)
        )
      `)
      .eq('id', req.params.id)
      .single();
    
    if (error) throw error;
    if (!challenge) return res.status(404).json({ message: 'Challenge not found' });
    
    res.json(challenge);
  } catch (err) {
    console.error('Get challenge error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// PUT /api/challenges/:id - Update challenge (creator only)
router.put('/:id', auth, async (req, res) => {
  try {
    // Check if user is creator
    const { data: challenge } = await supabase
      .from('challenges')
      .select('creator_id')
      .eq('id', req.params.id)
      .single();

    if (!challenge) return res.status(404).json({ message: 'Challenge not found' });
    if (challenge.creator_id !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    // Update challenge
    const { data: updated, error } = await supabase
      .from('challenges')
      .update(req.body)
      .eq('id', req.params.id)
      .select()
      .single();

    if (error) throw error;
    res.json(updated);
  } catch (err) {
    console.error('Update challenge error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// DELETE /api/challenges/:id - Delete challenge (creator only)
router.delete('/:id', auth, async (req, res) => {
  try {
    const { data: challenge } = await supabase
      .from('challenges')
      .select('creator_id')
      .eq('id', req.params.id)
      .single();

    if (!challenge) return res.status(404).json({ message: 'Challenge not found' });
    if (challenge.creator_id !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const { error } = await supabase
      .from('challenges')
      .delete()
      .eq('id', req.params.id);

    if (error) throw error;
    res.json({ message: 'Challenge deleted' });
  } catch (err) {
    console.error('Delete challenge error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/challenges/:id/join - Join a challenge
router.post('/:id/join', auth, async (req, res) => {
  try {
    // Check if already joined
    const { data: existing } = await supabase
      .from('challenge_participants')
      .select('id')
      .eq('challenge_id', req.params.id)
      .eq('user_id', req.user.id)
      .single();

    if (existing) {
      return res.status(400).json({ message: 'Already joined' });
    }

    // Join challenge
    const { data: participant, error } = await supabase
      .from('challenge_participants')
      .insert([{
        challenge_id: req.params.id,
        user_id: req.user.id,
      }])
      .select()
      .single();

    if (error) throw error;
    res.json(participant);
  } catch (err) {
    console.error('Join challenge error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/challenges/:id/checkin - Daily check-in
router.post('/:id/checkin', auth, async (req, res) => {
  try {
    // Get participant
    const { data: participant, error: getError } = await supabase
      .from('challenge_participants')
      .select('*')
      .eq('challenge_id', req.params.id)
      .eq('user_id', req.user.id)
      .single();

    if (getError || !participant) {
      return res.status(400).json({ message: 'Not a participant' });
    }

    if (participant.checked_in_today) {
      return res.status(400).json({ message: 'Already checked in today' });
    }

    const now = new Date();
    const lastCheckIn = participant.last_check_in ? new Date(participant.last_check_in) : null;
    
    // Calculate streak
    let newStreak = 1;
    if (lastCheckIn) {
      const hoursSinceLastCheckIn = (now - lastCheckIn) / (1000 * 60 * 60);
      if (hoursSinceLastCheckIn <= 48) {
        newStreak = participant.streak + 1;
      }
    }

    // Update participant
    const { data: updated, error: updateError } = await supabase
      .from('challenge_participants')
      .update({
        progress: participant.progress + 1,
        streak: newStreak,
        checked_in_today: true,
        last_check_in: now.toISOString(),
      })
      .eq('id', participant.id)
      .select()
      .single();

    if (updateError) throw updateError;

    // Add location if provided
    if (req.body.location) {
      await supabase
        .from('location_history')
        .insert([{
          participant_id: participant.id,
          lat: req.body.location.lat,
          lng: req.body.location.lng,
          name: req.body.location.name || 'Unknown',
        }]);
    }

    res.json({ message: 'Check-in successful', participant: updated });
  } catch (err) {
    console.error('Check-in error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/challenges/:id/leaderboard - Get leaderboard
router.get('/:id/leaderboard', auth, async (req, res) => {
  try {
    const { data: participants, error } = await supabase
      .from('challenge_participants')
      .select(`
        progress,
        streak,
        user:users(id, username, level)
      `)
      .eq('challenge_id', req.params.id)
      .order('progress', { ascending: false });

    if (error) throw error;
    res.json(participants);
  } catch (err) {
    console.error('Leaderboard error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/challenges/:id/chat - Get group messages
router.get('/:id/chat', auth, async (req, res) => {
  try {
    const { data: messages, error } = await supabase
      .from('group_messages')
      .select(`
        *,
        user:users(id, username, level),
        reply_to:group_messages(id, text, user:users(username)),
        likes:group_message_likes(user_id)
      `)
      .eq('challenge_id', req.params.id)
      .order('created_at', { ascending: true })
      .limit(100);

    if (error) throw error;
    res.json(messages);
  } catch (err) {
    console.error('Get chat error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/challenges/:id/chat - Post message
router.post('/:id/chat', auth, async (req, res) => {
  try {
    const { text, replyTo } = req.body;
    
    const { data: message, error } = await supabase
      .from('group_messages')
      .insert([{
        challenge_id: req.params.id,
        user_id: req.user.id,
        text,
        reply_to_id: replyTo,
      }])
      .select(`
        *,
        user:users(id, username, level)
      `)
      .single();

    if (error) throw error;
    res.status(201).json(message);
  } catch (err) {
    console.error('Post message error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// PUT /api/challenges/:id/chat/:msgId/like - Like/unlike message
router.put('/:id/chat/:msgId/like', auth, async (req, res) => {
  try {
    // Check if already liked
    const { data: existing } = await supabase
      .from('group_message_likes')
      .select('id')
      .eq('message_id', req.params.msgId)
      .eq('user_id', req.user.id)
      .single();

    if (existing) {
      // Unlike
      await supabase
        .from('group_message_likes')
        .delete()
        .eq('id', existing.id);
    } else {
      // Like
      await supabase
        .from('group_message_likes')
        .insert([{
          message_id: req.params.msgId,
          user_id: req.user.id,
        }]);
    }

    // Get updated message
    const { data: message, error } = await supabase
      .from('group_messages')
      .select(`
        *,
        likes:group_message_likes(user_id)
      `)
      .eq('id', req.params.msgId)
      .single();

    if (error) throw error;
    res.json(message);
  } catch (err) {
    console.error('Like message error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
