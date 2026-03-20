const mongoose = require('mongoose');

const ParticipantSchema = new mongoose.Schema({
  user:           { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  progress:       { type: Number, default: 0 },
  streak:         { type: Number, default: 0 },
  checkedInToday: { type: Boolean, default: false },
  lastCheckIn:    { type: Date },
  locationHistory:[{ lat: Number, lng: Number, name: String, timestamp: Date }],
  badges:         [{ name: String, earnedAt: Date }],
});

const ChallengeSchema = new mongoose.Schema({
  title:         { type: String, required: true, trim: true },
  description:   { type: String, default: '' },
  emoji:         { type: String, default: '🎯' },
  category:      { type: String, enum: ['Fitness','Learning','Wellness','Creativity','Productivity'], required: true },
  mode:          { type: String, enum: ['solo','competitive'], default: 'solo' },
  visibility:    { type: String, enum: ['public','private'], default: 'public' },
  duration:      { type: Number, min: 7, max: 365, default: 100 },
  reminderTime:  { type: String, default: '08:00' },  // HH:MM
  startMode:     { type: String, enum: ['now','scheduled'], default: 'now' },
  scheduledStart:{ type: Date },
  liveStarted:   { type: Boolean, default: false },
  liveStartTime: { type: Date },
  requiresLocation: { type: Boolean, default: false },
  creator:       { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  participants:  [ParticipantSchema],
  deadline:      { type: Date },
  color:         { type: String, default: '#FF6B35' },
}, { timestamps: true });

// Indexes for performance
ChallengeSchema.index({ visibility: 1, deadline: 1 });
ChallengeSchema.index({ creator: 1 });
ChallengeSchema.index({ category: 1 });

// Reset checkedInToday at midnight (cron job should call this)
ChallengeSchema.statics.resetDailyCheckins = async function() {
  await this.updateMany({}, { $set: { 'participants.$[].checkedInToday': false } });
};

module.exports = mongoose.model('Challenge', ChallengeSchema);
