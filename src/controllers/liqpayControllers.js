import { Order } from "../models/orders.js";
import { verifyLiqPaySignature } from "../services/liqpayService.js";

export const liqPayCallback = async (req, res)=> {
    const { data, signature} = req.body ?? {};

    console.log('LiqPay callback received:', req.body);

    if(!verifyLiqPaySignature(data, signature)){
        return res.status(400).send('Invalid signature');
    }

    let paymentData;

    try{
        paymentData = JSON.parse(
            Buffer.from(data, 'base64').toString('utf8'),
        );
    } catch {
        return res.status(400).send('Invalid payment data');
    }

    if(
        paymentData.public_key !== process.env.LIQPAY_PUBLIC_KEY ||
        paymentData.action !== 'pay' ||
        paymentData.currency !== 'UAH' ||
        !paymentData.order_id ||
        !Number.isFinite(Number(paymentData.amount))
    ) {
        return res.status(400).send('Invalid payment details');
    }

    console.log('LiqPay payment status:', paymentData.status);
    console.log('LiqPay payment data:', paymentData);

    const orders = await Order.find({
        orderGroupId: paymentData.order_id,
        payment: 'Bank',
    });

    if(orders.length === 0) {
        return res.status(404).send('Order not found');
    }

    const expectedAmount = orders.reduce(
        (acc, order)=> acc + Math.round(Number(order.price) * 100), 0,);

    const receivedAmount = Math.round(Number(paymentData.amount) * 100);    

    if(expectedAmount !== receivedAmount){
        return res.status(400).send('Payment amount mismatch');
    }

    const updateData = {};

    if(paymentData.payment_id != null) {
        updateData.paymentId = String(paymentData.payment_id);
    } 

    if(paymentData.status === 'success' || paymentData.status === 'sandbox'){
        updateData.paymentStatus = 'Paid';

        await Order.updateMany(
            {
                orderGroupId: paymentData.order_id,
                paymentStatus: {$in: ['Pending', 'Failed']},
            },
            {
                $set: updateData,
            },
        );

    } else if (
        ['error', 'failure'].includes(paymentData.status)){
            updateData.paymentStatus = 'Failed';
            await Order.updateMany({
                orderGroupId: paymentData.order_id,
                paymentStatus: 'Pending',
            },
            {
                $set: updateData,
            },
        );

        } else {
            return res.status(200).send('ok');
        }

    return res.status(200).send('ok');
};