require("dotenv").config();

const express=require("express");
const app=express();
const http=require("http");
const {Server}=require("socket.io");

const connectDb=require("./ConnectDB/dbConnect");
const {createNotification}=require("../API/Controllers/System/NotificationController/notificationController")

const cors=require("cors");
app.use(cors());

const server=http.createServer(app);

const io = new Server(server , {
    cors:{
        origin:"http://localhost:3000"
    }
})

io.on("connection",(socket)=>{
    socket.on("send_message",(data)=>{
         
    });
})

server.listen(3001, async ()=>{
    console.log("Socket is running on port 3001")
})