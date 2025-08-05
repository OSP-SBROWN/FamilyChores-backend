import { Router } from 'express';

const router = Router();

router.get('/', (req, res) => {
  res.json({ success: true, message: 'Roster endpoint - TODO: implement' });
});

export default router;
