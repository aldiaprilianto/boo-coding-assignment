const express = require('express');
const router = express.Router();
const Comment = require('../models/Comment');
const Profile = require('../models/Profile');
const User = require('../models/User');

module.exports = function () {
    // save new comment
    router.post('/', async (req, res) => {
        try {
            const { profileId, userId, text, mbti, enneagram, zodiac, title } = req.body;

            if (!profileId || !userId || !text) {
                return res.status(400).json({ error: 'invalid data' });
            }

            const doc = await Comment.create({
                profileId, userId, text, mbti, enneagram, zodiac, title
            });

            res.status(201).json(doc);
        } catch (e) {
            res.status(400).json({ error: e.message });
        }
    });

    // fetch comments with optional filtering
    router.get('/', async (req, res) => {
        try {
            const { profileId, sort, mbti, enneagram, zodiac } = req.query;

            if (!profileId) return res.status(400).json({ error: 'id required' });

            let filter = { profileId };
            if (mbti) filter.mbti = mbti;
            if (enneagram) filter.enneagram = enneagram;
            if (zodiac) filter.zodiac = zodiac;

            let order = { createdAt: -1 };
            if (sort === 'best') order = { likeCount: -1, createdAt: -1 };

            const limit = parseInt(req.query.limit) || 20;
            const skip = parseInt(req.query.skip) || 0;

            const data = await Comment.find(filter)
                .populate('userId', 'name')
                .sort(order)
                .skip(skip)
                .limit(limit)
                .lean();

            res.json(data);
        } catch (e) {
            res.status(500).json({ error: e.message });
        }
    });

    // toggle like on comment
    router.post('/:id/vote', async (req, res) => {
        try {
            const { userId } = req.body;
            const comment = await Comment.findById(req.params.id);

            if (!comment) return res.status(404).json({ error: 'not found' });
            if (!userId) return res.status(400).json({ error: 'user id required' });

            const idx = comment.likes.findIndex(u => u.toString() === userId.toString());

            if (idx > -1) {
                comment.likes.splice(idx, 1);
            } else {
                comment.likes.push(userId);
            }

            await comment.save();
            res.json({
                likes: comment.likeCount,
                hasLiked: idx === -1
            });
        } catch (e) {
            res.status(400).json({ error: e.message });
        }
    });

    return router;
};
