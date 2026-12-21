import { getPlanById } from "../config/Plans.js"
export const createOrder = async (req, res) =>{
    try{
        const {plan} = req.body
        const userId = req.headers["x-user-id"]
        const selectedPlan = await getPlanById(plan)

            if(!selectedPlan){
                return res.status(404).json({message:"plan not found"})
            }

        const orders = await Razorpay.orders.create({
            amount: selectedPlan.amount*100,
            currency:"INR",
            reciept: `reciept - ${Date.now()}`
        })

        await Payment.create({
            userId,
            orderId: orders.id,
            amount:selectedPlan.amount,
            credits:selectedPlan.credits,
            plan:selectedPlan.id,
            currency:orders.currency,
            status:"created"
        })

        return res.status(200).json({order, plan:selectedPlan})
    }
    catch (error){
        return res.status(500).json({message:"order error"})     
    }
}

export const verifyPayment= async(req, res) =>{

    try{
    const {
        razorpay_order_id ,
        razorpay_payment_id,
        razorpay_signature
    } = req.body

    const generateSignature = crypto
                            .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
                            .update(`${razorpay_order_id} | ${razorpay_payment_id}`)
                            .digest("hex")

    if (generateSignature !== razorpay_signature){
        return res.status(400).json({message: "Payment Verification Failed"})
    }

        const payment = await Payment.findOne({orderId:razorpay_order_id})

        if(!payment){
            return res.status(404).json({message: "Payment Not Found"})

        }
        payment.status="paid"
        payment.paymentId = razorpay_payment_id
        await payment.save()
        const {data}=await axios.post(`${process.env.AUTH_SERVICE}/update-plan`,{userId:payment.userId,plan:payment.plan,credits:payment.credits})
        console.log(data)
        return res.status(200).json({message:"Payment Verified"})
    }
    catch (error){
         return res.status(500).json({message:"verify error"})  
    }
}
