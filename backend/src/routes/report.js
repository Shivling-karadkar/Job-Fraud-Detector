const express = require('express');
const router = express.Router();
const multer = require('multer');
const Listing = require('../models/Listing');
const Vote = require('../models/Vote');
const { analyzeListing } = require('../detection');

const upload = multer();

router.post('/submit', upload.none(), async (req, res) => {
  try {
    const { title, company, location, description, sourceUrl, reporter } = req.body;
    const listing = new Listing({ title, company, location, description, sourceUrl, reporter });

    const result = analyzeListing({ title, description, sourceUrl });
    listing.detectionScore = result.score;
    listing.flaggedReasons = result.flaggedReasons;
    listing.status = result.score > 30 ? 'review' : 'pending';

    await listing.save();
    res.json({ ok: true, listing });

  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, error: err.message });
  }
});

router.get('/listings', async (req, res) => {
  const listings = await Listing.find().sort({ createdAt: -1 }).limit(200);
  res.json({ ok: true, listings });
});

router.post('/vote', async (req, res) => {
  try {
    const { listingId, userId, vote } = req.body;
    if (!['up', 'down'].includes(vote)) {
      return res.status(400).json({ ok: false, error: 'invalid vote' });
    }

    const v = new Vote({ listingId, userId, vote });
    await v.save();

    const listing = await Listing.findById(listingId);
    if (!listing) {
      return res.status(404).json({ ok: false, error: "not found" });
    }

    if (vote === 'up') listing.upvotes += 1;
    else listing.downvotes += 1;

    await listing.save();
    res.json({ ok: true, listing });

  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, error: err.message });
  }
});

module.exports = router;
