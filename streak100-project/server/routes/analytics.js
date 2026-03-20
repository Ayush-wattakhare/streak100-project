const express = require('express');
const router = express.Router();
const supabase = require('../config/supabase');
const auth = require('../middleware/auth');

// GET /api/analytics/dashboard - User dashboard stats
router.get('/dashboard', auth, async (req, res) => {
  try {
    // Get all user's challenges
    const { data: participants, error } = await supabase
      .from('challenge_participants')
      .select(`
        *,
        challenge:challenges(*)
      `)
      .eq('user_id', req.user.id);

    if (error) throw error;

    const now = new Date();
    const active = participants.filter(p => new Date(p.challenge.deadline) > now).length;
    const completed = participants.filter(p => p.progress >= p.challenge.duration).length;
    const maxStreak = Math.max(...participants.map(p => p.streak), 0);

    const challenges = participants.map(p => ({
      id: p.challenge.id,
      title: p.challenge.title,
      emoji: p.challenge.emoji,
      category: p.challenge.category,
      progress: p.progress,
      streak: p.streak,
      duration: p.challenge.duration,
      deadline: p.challenge.deadline,
      checkedInToday: p.checked_in_today,
    }));

    res.json({
      active,
      completed,
      streak: maxStreak,
      level: req.user.level,
      xp: req.user.xp,
      challenges,
    });
  } catch (err) {
    console.error('Dashboard error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/analytics/badges - User badges
router.get('/badges', auth, async (req, res) => {
  try {
    const { data: participants, error } = await supabase
      .from('challenge_participants')
      .select(`
        progress,
        streak,
        location_history:location_history(count)
      `)
      .eq('user_id', req.user.id);

    if (error) throw error;

    const badges = [];
    let totalProgress = 0;
    let maxStreak = 0;
    let gpsCheckins = 0;

    participants.forEach(p => {
      totalProgress += p.progress;
      if (p.streak > maxStreak) maxStreak = p.streak;
      gpsCheckins += p.location_history?.[0]?.count || 0;
    });

    if (totalProgress >= 10) badges.push({ name: 'Bronze', icon: '🥉', description: '10 check-ins' });
    if (totalProgress >= 30) badges.push({ name: 'Silver', icon: '🥈', description: '30 check-ins' });
    if (totalProgress >= 50) badges.push({ name: 'Gold', icon: '🥇', description: '50 check-ins' });
    if (totalProgress >= 100) badges.push({ name: 'Platinum', icon: '💎', description: '100 check-ins' });
    if (maxStreak >= 7) badges.push({ name: 'Week Warrior', icon: '🔥', description: '7-day streak' });
    if (maxStreak >= 30) badges.push({ name: 'Month Master', icon: '👑', description: '30-day streak' });
    if (gpsCheckins >= 10) badges.push({ name: 'GPS Pro', icon: '📍', description: '10 GPS check-ins' });

    res.json(badges);
  } catch (err) {
    console.error('Badges error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
