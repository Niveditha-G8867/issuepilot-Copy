import Bug, { STATUSES, PRIORITIES } from '../models/Bug.js';

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const notFoundBug = (res) => res.status(404).json({ success: false, error: 'Bug not found' });

// GET /api/bugs?search=&status=&priority=&category=
export const getAllBugs = async (req, res, next) => {
  try {
    const filter = {};
    for (const key of ['status', 'priority', 'category']) {
      if (typeof req.query[key] === 'string' && req.query[key]) filter[key] = req.query[key];
    }
    const search = typeof req.query.search === 'string' ? req.query.search.trim() : '';
    if (search) {
      const regex = new RegExp(escapeRegex(search), 'i');
      filter.$or = [{ title: regex }, { description: regex }, { reporter: regex }];
    }
    const bugs = await Bug.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, count: bugs.length, data: bugs });
  } catch (error) {
    next(error);
  }
};

// GET /api/bugs/stats
export const getBugStats = async (req, res, next) => {
  try {
    const bugs = await Bug.find();
    const countBy = (key, values) =>
      Object.fromEntries(values.map((v) => [v, bugs.filter((b) => b[key] === v).length]));
    res.json({
      success: true,
      data: {
        total: bugs.length,
        status: countBy('status', STATUSES),
        priority: countBy('priority', PRIORITIES),
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getBugById = async (req, res, next) => {
  try {
    const bug = await Bug.findById(req.params.id);
    if (!bug) return notFoundBug(res);
    res.json({ success: true, data: bug });
  } catch (error) {
    next(error);
  }
};

export const createBug = async (req, res, next) => {
  try {
    const bug = await Bug.create(req.body);
    res.status(201).json({ success: true, data: bug });
  } catch (error) {
    next(error);
  }
};

export const updateBug = async (req, res, next) => {
  try {
    const bug = await Bug.findByIdAndUpdate(req.params.id, req.body, { returnDocument: 'after', runValidators: true });
    if (!bug) return notFoundBug(res);
    res.json({ success: true, data: bug });
  } catch (error) {
    next(error);
  }
};

export const deleteBug = async (req, res, next) => {
  try {
    const bug = await Bug.findByIdAndDelete(req.params.id);
    if (!bug) return notFoundBug(res);
    res.json({ success: true, data: {} });
  } catch (error) {
    next(error);
  }
};
