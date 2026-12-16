import { Router } from 'express';
import { createCareerApplication, getCareerApplications, deleteCareerApplication, downloadResume } from '../controllers/careerApplicationController';
import { authenticateAdmin } from '../middleware/auth';
import { validateIdParam } from '../middleware/validate';
import rateLimit from 'express-rate-limit';
import multer from 'multer';

const careerLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, error: 'Too many requests from this IP, please try again later.' },
});

const router = Router();
const resumeUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 4 * 1024 * 1024, files: 1, fields: 8, fieldSize: 16_384 },
});

router.post('/', careerLimiter, resumeUpload.single('resume'), createCareerApplication);
router.get('/', authenticateAdmin, getCareerApplications);
router.get('/:id/resume', authenticateAdmin, validateIdParam, downloadResume);
router.delete('/:id', authenticateAdmin, validateIdParam, deleteCareerApplication);

export default router;
