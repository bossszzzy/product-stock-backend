import { Router } from 'express';
import { getProducts, postProduct, patchProduct } from '../controllers/product.controller';
import { requireAuth } from '../middlewares/authenticate.middleware';

const r = Router();
r.get('/',      requireAuth(['ADMIN','STAFF','VIEWER']), getProducts);
r.post('/',     requireAuth(['ADMIN','STAFF']),          postProduct);
r.patch('/:id', requireAuth(['ADMIN','STAFF']),          patchProduct);
export default r;
