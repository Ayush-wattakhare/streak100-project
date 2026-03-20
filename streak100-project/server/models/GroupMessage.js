const mongoose = require('mongoose');

const GroupMessageSchema = new mongoose.Schema({
  challenge: { type: mongoose.Schema.Types.ObjectId, ref: 'Challenge', required: true },
  user:      { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  text:      { type: String, required: true, maxlength: 1000 },
  likes:     [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  replyTo:   { type: mongoose.Schema.Types.ObjectId, ref: 'GroupMessage' },
}, { timestamps: true });

GroupMessageSchema.index({ challenge: 1, createdAt: -1 });

module.exports = mongoose.model('GroupMessage', GroupMessageSchema);
