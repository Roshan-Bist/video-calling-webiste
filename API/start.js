require("express-async-errors");
require('dotenv').config();

const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);

//Imported
const express = require("express");
const session = require("express-session");
const path = require("path");
const app = express();
const mongoose = require('mongoose');
const MongoDBStore = require("connect-mongo");
//const passport = require('passport'); 
//const LocalStrategy = require('passport-local').Strategy;

//React modules

//user-defined-dependencies
const applicationDetailsRouter = require("./Routes/applicationDetailsRoutes/applicationDetailsRoutes");
const subscriberRouter = require("./Routes/SubscriptionRoute/subscriberRoute");
const taxRouter = require("./Routes/adminRoute/taxRoute/taxRoute");
const userRouter = require("./Routes/userRoute/userRoute");
const subscriptionRouter = require("./Routes/SubscriptionRoute/subscriptionRoute");
const scanner = require("./Routes/systemRoutes/ScannerRoutes/ScannerRoutes");
const couponRouter = require("./Routes/systemRoutes/cuponRoute/CuponRoutes");
const serviceCharge = require("./Routes/systemRoutes/ServiceCharge/serviceCharge");
const adminRouter = require("./Routes/adminRoute/adminRoute");
const validationRouter = require("./Routes/validationRoute/validationRoute");
const settlementRouter = require('./Routes/systemRoutes/settlementRoutes/settlementRoutes');
const eventRouter = require("./Routes/eventRoute/eventRoute");
const blogRouter = require("./Routes/systemRoutes/blogRoute/blogRoutes");
const systemRouter = require("./Routes/systemRoutes/systemRoutes");
const organizerRouter = require("./Routes/organizerRoute/organizerRoute")
const invoiceRouter = require("./Routes/systemRoutes/InvoiceRoute/InvoiceRoute");
const reviewRouter = require("./Routes/reviewRoute/ReviewRoute");
const favouriteRouter = require("./Routes/userRoute/favouriteRoute/favouriteRoute");
const reportRouter = require("./Routes/reportRoute/reportRoute");
const planRouter = require("./Routes/SubscriptionRoute/subscriptionRoute");
const onboardingRouter = require("./Routes/onbodrdingRoute/onboardingRoute");
const demoRouter = require("./Routes/demoRoute/demoRoute");
const TicketRouter = require("./Routes/systemRoutes/ticketRoutes/ticketRoutes")
const errorController = require("./Error_Handlers/errorController");
const notificationRouter = require('./Routes/systemRoutes/notificationRoute/notificationRoute');
const emailRouter = require("./Routes/organizerRoute/EmailRoute/emailRoute");
const Buyticket = require("./Routes/systemRoutes/ticketRoutes/BuySendTicekt");
// const users = require("./Models/UsersModels/userModel");
// const organizers = require("./Models/OrganizerModels/organisationModel");
const connectDb = require("./Connectors/dbConnector");
const notFoundError = require("./Error_Handlers/notFoundError");
const roleRouter = require("./Routes/systemRoutes/roleRoute/roleRoute");
const cors = require("cors");
const bodyParser = require('body-parser');
const notificationMessageRoute=require("./Routes/systemRoutes/notificationRoute/notificationMessageRoute");



//Other middlewares
app.use(express.static(path.join(__dirname, "../build")));




app.use(cors());
app.set('view engine', 'ejs');
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.set('trust proxy', 1);

app.use(session({
    secret: 'Keyboard cat',
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false, expires: 3 * 24 * 60 * 60 * 1000 },
    store: MongoDBStore.create({ mongoUrl: process.env.MONGODB_URI })
}));

app.use("/api/V1/users", userRouter, emailRouter, reportRouter, Buyticket, favouriteRouter);
app.use("/api/V1", validationRouter); //api/V1/organizer/confirmation/:token
app.use("/api/V1/events", eventRouter); // api/V1/events/number
app.use("/api/V1/admin", adminRouter, taxRouter, serviceCharge, planRouter);
app.use("/api/V1/coupon", couponRouter)
app.use("/api/V1/organizer", TicketRouter, organizerRouter);//api/V1/organizer/:id
app.use("/api/V1/reports", reportRouter);
app.use("/api/V1/reviews", reviewRouter);
app.use("/api/V1/subscriber", subscriberRouter);
app.use("/api/V1/subscription", subscriptionRouter);
//app.use("/api/V1/organizer/cupon",CuponRouter); 
app.use("/api/V1/system", systemRouter, blogRouter, roleRouter);//api/V1/system/session 
app.use("/api/V1/application", applicationDetailsRouter);
app.use("/api/V1/invoice", invoiceRouter);
app.use("/api/V1/scanner", scanner);
app.use("/api/V1/tax", taxRouter);
app.use("/api/V1/settlementReport", settlementRouter);
app.use("/api/V1/notiMembers",notificationRouter);
app.use("/api/V1/notiMessage",notificationMessageRoute);
// app.use("/api/V1/user/review",Review);
// app.use("/api/V1/user/report",Report);
app.use("/api/V1/demo", demoRouter);
//app.use("/api/V1/admin/plan",plan);
app.use(cors())

// app.post('/payment', async (req, res) => {
//     console.log(" i am called");
//     let status, error;
//     const { token, amount } = req.body;
//     try {
//       await stripe.charges.create({
//         source: token.id,
//         amount,
//         currency: 'usd',DELETE
//       });
//       console.log("working...");
//       status = 'success';
//     } catch (error) {
//       console.log(error);
//       status = 'Failure';
//     }
//     res.json({ error, status });
//   });

// app.use("/api/V1/user",userRouter,reviewRouter,blogRouter,reportRouter,favouriteRouter);
// app.use("/api/V1/admin",adminRouter,taxRouter,planRouter,fetcherRouter);//api/v1/admin/register   - > register
// app.use("/api/V1",validationRouter);
// app.use("/api/V1/organizer",cuponRouter,invoiceRouter,organizerRouter,subscriberRouter,eventRouter,onboardingRouter,reportRouter);


app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../build', 'index.html'));
});

 
app.use(notFoundError);
app.use(errorController);


//Start 
const start = async () => {
    const port = process.env.PORT;
    try {
        await connectDb(process.env.MONGODB_URI);
        app.listen(port, () => console.log(`API is listening to port ${port}`));
    }
    catch (err) {
        console.log(err);
    } 
}

mongoose.set('strictQuery', true)
start();    