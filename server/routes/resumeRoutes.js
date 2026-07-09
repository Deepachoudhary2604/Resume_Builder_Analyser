import express from 'express';
import {
  createResume,
  getUserResumes,
  getResumeById,
  getPublicResume,
  updateResume,
  deleteResume,
  downloadResume
} from '../controllers/resumeControllers.js';
import { protect } from '../middlewares/authMiddleware.js';
import { validateCreateResume, validateUpdateResume, validateResumeId } from '../middlewares/validate.js';

const router = express.Router();

router.post('/', protect, validateCreateResume, createResume);
router.get('/', protect, getUserResumes);
router.get('/:resumeId', protect, validateResumeId, getResumeById);
router.put('/:resumeId', protect, validateResumeId, validateUpdateResume, updateResume);
router.delete('/:resumeId', protect, validateResumeId, deleteResume);
router.get('/:resumeId/download', protect, validateResumeId, downloadResume);
router.get('/public/:resumeId', getPublicResume);

export default router;
