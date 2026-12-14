import { Router } from "express";
import { liqPayCallback } from "../controllers/liqpayControllers";

const router = Router();

router.post('/api/payments/liqpay/callback', liqPayCallback);

export default router;