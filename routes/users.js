const express = require('express');
const router = express.Router();
const User = require('../models/User');

module.exports = function () {
    // POST: Create/Find User by name
    router.post('/', async (req, res) => {
        try {
            const { name } = req.body;
            let user = await User.findOne({ name });
            if (!user) {
                user = await User.create({ name });
            }
            res.status(200).json(user);
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    });

    return router;
};
