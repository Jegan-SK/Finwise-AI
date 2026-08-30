import { Router } from 'express';
import { db } from '../db.js';
import { buildTwin } from '../services/twinBuilder.js';

const router = Router();

// GET /api/twin — the current financial twin snapshot for this user,
// built fresh from whatever accounts/transactions currently exist.
router.get('/', (req, res) => {
  const data = db.get();
  const accounts = data.accounts.filter((a) => a.userId === req.user.id);
  const transactions = data.transactions.filter((t) => t.userId === req.user.id);

  const twin = buildTwin({ accounts, transactions });
  res.json({ twin });
});

export default router;
