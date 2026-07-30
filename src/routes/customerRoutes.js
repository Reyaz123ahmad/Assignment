import express from 'express';
import { 
  addCustomer, 
  getCustomers, 
  cancelCustomer 
} from '../controllers/customerController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.use(authenticate); // All routes protected

router.post('/customer', addCustomer);
router.get('/customers', getCustomers);
router.patch('/customer/:id/cancel', cancelCustomer);

export default router;