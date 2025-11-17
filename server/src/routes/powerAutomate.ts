import { Router } from 'express';

import { authMiddleware } from '../middlewares/authMiddleware';
import { handleSendIssue } from '../controllers/PowerAutomateController';
const router = Router();

router.post(
  '/issues',
  authMiddleware,
  handleSendIssue,
); //TODO Rewrite as GET to make endpoint RESTful
export default router;
