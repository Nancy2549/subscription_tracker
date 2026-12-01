import { Router } from 'express';
import authorize from '../middlewares/auth.middleware.js';
import { createSubscription, getUserSubscriptions } from '../CONTROLLERS/subscription.controller.js';
const subscriptionRouter = Router();

subscriptionRouter.get('/', (req, res) => {
  res.send('Get all subscriptions');
});

subscriptionRouter.get('/:id', (req, res) => {
  res.send('Get subscription details');
});

subscriptionRouter.post('/',authorize, createSubscription);

subscriptionRouter.put('/:id', (req, res) => {
  res.send('Update subscription route');
});

subscriptionRouter.delete('/:id', (req, res) => {
  res.send('Delete subscription route');
});

subscriptionRouter.get('/users/:id', authorize, getUserSubscriptions);

subscriptionRouter.put('/:id/cancel', (req, res) => {
  res.send('Cancel subscription route');
});

subscriptionRouter.get('/upcoming-renewals', (req, res) => {
  res.send('Get upcoming subscription details');
});

export default subscriptionRouter;
