import mongoose from 'mongoose';

const FIELDS = ['title', 'description', 'category', 'priority', 'status', 'reporter'];

export const validateId = (req, res, next) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ success: false, error: 'Invalid bug ID' });
  }
  next();
};

// Keeps only editable fields, so clients cannot overwrite _id or timestamps.
export const sanitizeBug = (req, res, next) => {
  const body = req.body || {};
  const clean = {};
  for (const field of FIELDS) {
    if (body[field] === undefined) continue;
    if (typeof body[field] !== 'string') {
      return res.status(400).json({ success: false, error: `${field} must be text` });
    }
    clean[field] = body[field];
  }
  if (Object.keys(clean).length === 0) {
    return res.status(400).json({ success: false, error: 'No bug fields were provided' });
  }
  req.body = clean;
  next();
};
