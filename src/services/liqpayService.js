import createHttpError from 'http-errors';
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
        throw createHttpError(500,'LiqPay API keys are missing');
    }
};

const generateSignature = (data) => {
    const signString = `${LIQPAY_PRIVATE_KEY}${data}${LIQPAY_PRIVATE_KEY}`;

    return crypto
        .createHash('sha3-256')
        .update(signString)
        .digest('base64');
};

export const createLiqPayPayment = ({amount, orderId, description,})=> {
    checkLiqPayConfig();

    const paymentData = {
        public_key: LIQPAY_PUBLIC_KEY,
        version: 7,
        action: 'pay',
        amount: Number(amount).toFixed(2),
        currency: 'UAH',
        description,
        sandbox: 1,
        order_id: orderId,
        result_url:`${FRONTEND_URL}/payment/result`,
        server_url: `${BACKEND_URL}/api/payments/liqpay/callback`,
    };

    console.log('LiqPay server_url:', paymentData.server_url);
    console.log('LiqPay result_url:', paymentData.result_url);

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

export const verifyLiqPaySignature = (data, receivedSignature) => {
    if(typeof data !== 'string' || typeof receivedSignature !== 'string') {
        return false;
    }

    const expectedSignature = generateSignature(data);

    const expertedBuffer = Buffer.from(expectedSignature);
    const receivedBuffer = Buffer.from(receivedSignature);

    if(expertedBuffer.length !== receivedBuffer.length){
        return false;
    }

    return crypto.timingSafeEqual(
        expertedBuffer,
        receivedBuffer,
    );
};