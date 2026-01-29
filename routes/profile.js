'use strict';

const express = require('express');
const router = express.Router();
const Profile = require('../models/Profile');

// Mock data for initial seed
const initialProfile = {
  name: "A Martinez",
  description: "Adolph Larrue Martinez III.",
  mbti: "ISFJ",
  enneagram: "9w3",
  variant: "sp/so",
  tritype: "725",
  socionics: "SEE",
  sloan: "RCOEN",
  psyche: "FEVL",
  image: "https://soulverse.boo.world/images/1.png",
  temperaments: "Melancholic-Phlegmatic"
};

module.exports = function () {

  // Seed default data if database is empty
  const getOrSeedFirstProfile = async () => {
    let profile = await Profile.findOne();
    if (!profile) {
      profile = await Profile.create(initialProfile);
    }
    return profile;
  };

  // POST: Create a new profile
  router.post('/', async function (req, res) {
    try {
      const profile = await Profile.create(req.body);
      res.status(201).json(profile);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });

  // GET: Retrieve profile by ID or default
  router.get('/:id', async function (req, res, next) {
    try {
      let profile;
      if (req.params.id === 'default') {
        profile = await getOrSeedFirstProfile();
      } else if (req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
        profile = await Profile.findById(req.params.id);
      } else {
        // Fallback for any other string
        profile = await getOrSeedFirstProfile();
      }

      if (!profile) {
        return res.status(404).send('Profile not found');
      }

      res.render('profile_template', {
        profile: profile,
      });
    } catch (err) {
      res.status(500).send(err.message);
    }
  });

  // Legacy root redirect
  router.get('/', (req, res) => res.redirect('/profile/default'));

  return router;
}
