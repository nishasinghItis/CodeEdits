import express from 'express';
import { getReview } from '../controller/aiController.js';

const router = express.Router();

router.post('/get-review', getReview);

export default router;
