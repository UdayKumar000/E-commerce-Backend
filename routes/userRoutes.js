import express from 'express';
import { addToCart, cartProducts, getAllProducts } from '../controllers/userControllers.js';
import { isLoggedIn } from '../middlewares/isLoggedIn.js';

const router = express.Router();

router.post('/api/addToCart/',isLoggedIn,addToCart )
router.get('/api/getCartItems/',isLoggedIn,cartProducts )
router.get('/api/getAllProducts/',getAllProducts)

export default router;