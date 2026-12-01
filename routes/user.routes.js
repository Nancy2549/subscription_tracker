import { Router } from 'express';
import authorize from '../middlewares/auth.middleware.js';
import { getUsers, getUser } from '../CONTROLLERS/user.controller.js';
const userRouter = Router();

userRouter.get('/', authorize, getUsers);


userRouter.get('/:id', authorize, getUser);


userRouter.post('/', authorize, (req, res) => {
  res.send('create user route');
});

userRouter.put('/:id', authorize, (req, res) => {
  res.send('update user route');
});

userRouter.delete('/:id', (req, res) => {
  res.send('delete user route');
});

export default userRouter;
