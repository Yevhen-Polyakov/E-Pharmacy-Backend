import crypto from 'node:crypto';

const {
    LIQPAY_PUBLIC_KEY,
    LIQPAY_PRIVATE_KEY,
    LIQPAY_API_URL,
    BACKEND_URL,
    FRONTEND_URL,
} = process.env;

const checkLiqPayConfig = () => {
    if(!LIQPAY_PUBLIC_KEY || !LIQPAY_PRIVATE_KEY) {
        throw new Error('LiqPay API keys are missing');
    }
};

const generateSignature = (data) => {
    const signString = `${LIQPAY_PRIVATE_KEY}${data}${LIQPAY_PRIVATE_KEY}`;

    return crypto
        .createHash('sha3-256')
        .update(signString)
        .digest('base64');
};

export const createLiqPayment = ({amount, orderId, description,})=> {
    checkLiqPayConfig();

    const paymentData = {
        public_key: LIQPAY_PUBLIC_KEY,
        version: 7,
        action: 'pay',
        amount: Number(amount).toFixed(2),
        currency: 'UAH',
        description,
        order_id: orderId,
        result_url:`${FRONTEND_URL}/payment/result`,
        server_url: `${BACKEND_URL}/api/payments/liqpay/callback`,
    };

    const data = Buffer
        .from(JSON.stringify(paymentData))
        .toString('base64');

    const signature = generateSignature(data);
    
    return {
        data,
        signature,
        url: LIQPAY_API_URL,
    };
};