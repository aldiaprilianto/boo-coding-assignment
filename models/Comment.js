const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
    profileId: { type: mongoose.Schema.Types.ObjectId, ref: 'Profile', required: true, index: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: String,
    text: { type: String, required: true },
    mbti: String,
    enneagram: String,
    zodiac: String,
    likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }], // Array of user IDs who liked
    likeCount: { type: Number, default: 0 } // Denormalized for faster sorting/scaling
}, { timestamps: true });

// Indexes for millions of users scenario
commentSchema.index({ profileId: 1, createdAt: -1 });
commentSchema.index({ profileId: 1, likeCount: -1 });
commentSchema.index({ mbti: 1 });
commentSchema.index({ enneagram: 1 });
commentSchema.index({ zodiac: 1 });

// Pre-save hook to update likeCount for efficient sorting
commentSchema.pre('save', function () {
    if (this.likes) {
        this.likeCount = this.likes.length;
    }
});

module.exports = mongoose.model('Comment', commentSchema);
