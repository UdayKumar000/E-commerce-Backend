import express from 'express';
import { addProduct } from '../controllers/adminControllers.js';
import { checkAdmin } from '../middlewares/checkAdmin.js';

const router = express.Router();

router.post('/api/addProduct/',checkAdmin,addProduct )


export default router;