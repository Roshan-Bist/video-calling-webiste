const revenueModel=require("../../../../Models/AdminModels/revenueModel/revenueModel");
const {StatusCodes}=require("http-status-codes");
const BadRequestError=require("../../../../Error_Handlers/badRequestError");

const revenueReportController=async (req,res)=>{
    const {orderId,customerName,eventName,quantity,paymentGateway,amount,tax,organizerCommission,adminRevenue,initiatedDate}=req.body;

    if(!orderId) throw new BadRequestError("Order Id is not present");
    if(!customerName) throw new BadRequestError("Customer name is not present");
    if(!eventName) throw new BadRequestError("Event name is not present");
    if(!quantity) throw new BadRequestError("Quantity is not present");
    if(!paymentGateway) throw new BadRequestError("Payment gateway is not present");
    if(!amount) throw new BadRequestError("Amount is not present");
    if(!tax) throw new BadRequestError("Tax is not present");
    if(!organizerCommission) throw new BadRequestError("Organizer commission is not present");
    if(!adminRevenue) throw new BadRequestError("Admin revenue is not present");
    if(!initiatedDate) throw new BadRequestError("Initiated date is not present");

    const createdRevenue=await revenueModel.create({...req.body});
    res.status(StatusCodes.CREATED).json({message : "Revenue report created" , createdRevenue:createdRevenue});
}
module.exports=revenueReportController;