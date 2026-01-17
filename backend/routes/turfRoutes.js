import express from 'express';
import Turf from '../models/Turf.js';

const router = express.Router();

// Get all turfs
router.get('/', async (req, res) => {
  try {
    const turfs = await Turf.find().sort({ createdAt: -1 });
    res.json(turfs);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching turfs', error: error.message });
  }
});

// Get single turf
router.get('/:id', async (req, res) => {
  try {
    const turf = await Turf.findById(req.params.id);
    if (!turf) {
      return res.status(404).json({ message: 'Turf not found' });
    }
    res.json(turf);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching turf', error: error.message });
  }
});

// Create new turf
router.post('/', async (req, res) => {
  try {
    const turf = new Turf(req.body);
    const savedTurf = await turf.save();
    res.status(201).json(savedTurf);
  } catch (error) {
    res.status(400).json({ message: 'Error creating turf', error: error.message });
  }
});

// Update turf
router.put('/:id', async (req, res) => {
  try {
    const updatedTurf = await Turf.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedTurf) {
      return res.status(404).json({ message: 'Turf not found' });
    }
    res.json(updatedTurf);
  } catch (error) {
    res.status(400).json({ message: 'Error updating turf', error: error.message });
  }
});

// Delete turf
router.delete('/:id', async (req, res) => {
  try {
    const deletedTurf = await Turf.findByIdAndDelete(req.params.id);
    if (!deletedTurf) {
      return res.status(404).json({ message: 'Turf not found' });
    }
    res.json({ message: 'Turf deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting turf', error: error.message });
  }
});

export default router;
