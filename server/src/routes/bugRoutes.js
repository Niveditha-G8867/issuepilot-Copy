import { Router } from 'express';
import { getAllBugs, getBugStats, getBugById, createBug, updateBug, deleteBug } from '../controllers/bugController.js';
import { validateId, sanitizeBug } from '../middlewares/validateBug.js';

const router = Router();

router.get('/', getAllBugs);
router.get('/stats', getBugStats); // must stay above /:id
router.get('/:id', validateId, getBugById);
router.post('/', sanitizeBug, createBug);
router.put('/:id', validateId, sanitizeBug, updateBug);
router.delete('/:id', validateId, deleteBug);

export default router;
