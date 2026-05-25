const socketRun = () => {
    const app = require("express")();
    const cors = require("cors");
    const http = require("http").Server(app);
    const io = require("socket.io")(http);

    app.use((req, res, next) => {
        res.setHeader("Access-Control-Allow-Origin", "http://localhost:3000");
        res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE");
        res.setHeader("Access-Control-Allow-Headers", "Content-Type");
        res.setHeader("Access-Control-Allow-Credentials", true);
        next();
    });

    io.on("connection", socket => {
        console.log(socket.id);
    })

    io.emit("myEvent", "Hello from the server!");

    http.listen(8080, () => console.log("Socket in 8080"));
}

socketRun();