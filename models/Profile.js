const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    mbti: String,
    enneagram: String,
    variant: String,
    tritype: String,
    socionics: String,
    sloan: String,
    psyche: String,
    image: { type: String, default: 'https://soulverse.boo.world/images/1.png' },
    temperaments: String
}, { timestamps: true });

// Index for faster retrieval by name or ID
profileSchema.index({ name: 'text' });

module.exports = mongoose.model('Profile', profileSchema);
