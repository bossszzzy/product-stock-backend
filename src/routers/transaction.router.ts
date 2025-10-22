import { Router } from 'express';
import { requireAuth } from '../middlewares/authenticate.middleware';
import {
  postReceive, postWithdraw, postIssue, postReturn,
  getTransactions, getTransaction
} from '../controllers/transaction.controller';

const r = Router();
r.get('/',    requireAuth(['ADMIN','STAFF','VIEWER']), getTransactions);
r.get('/:id', requireAuth(['ADMIN','STAFF','VIEWER']), getTransaction);
r.post('/receive',  requireAuth(['ADMIN','STAFF']), postReceive);
r.post('/withdraw', requireAuth(['ADMIN','STAFF']), postWithdraw);
r.post('/issue',    requireAuth(['ADMIN','STAFF']), postIssue);
r.post('/return',   requireAuth(['ADMIN','STAFF']), postReturn);
export default r;
