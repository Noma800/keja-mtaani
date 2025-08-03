const express = require('express');
const router = express.Router();
const supabase = require('../config/supabaseClient');

// GET all properties
router.get('/', async (req, res) => {
  const { data, error } = await supabase
    .from('properties')
    .select('*');

  if (error) {
    console.error('Supabase error:', error.message);
    return res.status(500).json({ error: error.message });
  }

  res.json(data);
});

// POST a new property
router.post('/', async (req, res) => {
  const {
    title,
    description,
    rent,
    unit_size,
    location_id,
    water_billing,
    electricity_billing,
    is_occupied,
    chat_enabled
  } = req.body;

  const { data, error } = await supabase
    .from('properties')
    .insert([
      {
        title,
        description,
        rent,
        unit_size,
        location_id,
        water_billing,
        electricity_billing,
        is_occupied,
        chat_enabled
      }
    ])
    .select(); // returns the inserted row

  if (error) {
    console.error("Supabase insert error:", error.message);
    return res.status(500).json({ error: error.message });
  }

  res.status(201).json(data[0]); // return the inserted property
});

module.exports = router;
