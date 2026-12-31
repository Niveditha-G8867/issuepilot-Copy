import Bug from '../models/Bug.js';

// @desc    Get all bugs
// @route   GET /api/bugs
// @access  Public
export const getAllBugs = async (req, res) => {
  try {
    const bugs = await Bug.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: bugs.length, data: bugs });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Get bug by id
// @route   GET /api/bugs/:id
// @access  Public
export const getBugById = async (req, res) => {
  try {
    const bug = await Bug.findById(req.params.id);
    if (!bug) {
      return res.status(404).json({ success: false, error: 'Bug not found' });
    }
    res.status(200).json({ success: true, data: bug });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Create new bug
// @route   POST /api/bugs
// @access  Public
export const createBug = async (req, res) => {
  try {
    const bug = await Bug.create(req.body);
    res.status(201).json({ success: true, data: bug });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Update bug
// @route   PUT /api/bugs/:id
// @access  Public
export const updateBug = async (req, res) => {
  try {
    const bug = await Bug.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!bug) {
      return res.status(404).json({ success: false, error: 'Bug not found' });
    }
    res.status(200).json({ success: true, data: bug });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Delete bug
// @route   DELETE /api/bugs/:id
// @access  Public
export const deleteBug = async (req, res) => {
  try {
    const bug = await Bug.findByIdAndDelete(req.params.id);
    if (!bug) {
      return res.status(404).json({ success: false, error: 'Bug not found' });
    }
    res.status(200).json({ success: true, data: {} });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};