import express from 'express';
import { createOrder, getUserOrders, getOrder } from '../controllers/orderController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect); // All order routes are protected

router.route('/').get(getUserOrders).post(createOrder);
router.get('/:id', getOrder);

export default router;