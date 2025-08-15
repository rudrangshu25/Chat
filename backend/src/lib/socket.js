import { Server } from "socket.io";
import http from "http";
import express from "express";

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: ["http://localhost:5173"],
    },
});

export function getReceiverSocketId(userId) {
    return userSocketMap[userId];
}
//used to store online users
const userSocketMap = {};

io.on("connection", (socket) => {
    console.log(`User Connected ${socket.id}`);

    const userId = socket.handshake.query.userId;
    if(userId)userSocketMap[userId] = socket.id;

    //send everyone the list of online users
    io.emit("user-connected", Object.keys(userSocketMap));
    
    //send the current online users list to the newly connected user
    socket.emit("user-connected", Object.keys(userSocketMap));

    socket.on("disconnect", () => {
        console.log(`User Disconnected ${socket.id}`);
        if(userId){
            delete userSocketMap[userId];
            io.emit("user-disconnected", Object.keys(userSocketMap));
        }
    });
});


export { io , server , app };