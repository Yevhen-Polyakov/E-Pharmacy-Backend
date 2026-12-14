import { Router } from "express";
import { liqPayCallback } from "../controllers/liqpayControllers.js";

const router = Router();

router.post('/api/payments/liqpay/callback', liqPayCallback);

export default router;