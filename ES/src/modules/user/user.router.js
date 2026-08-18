import express from 'express';
import { addUser, deleteUser, getAllUsers ,updateUser } from './user.controller.js';
const router = express.Router();
router.get('/users', getAllUsers)
router.post('/users',addUser)
router.put('/users/:id',updateUser)
router.delete('/users/:id',deleteUser)
export default router