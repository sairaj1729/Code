const express = require('express');
const path = require('path');
const { Server } = require("socket.io");

const app = express();

// Create server instance
const server = app.listen(9000, () => {
    console.log("Server started at port 9000");
});

// Serve static files
app.use(express.static(path.resolve('./public')));

// Route for index.html
app.get('/', (req, res) => {
    res.sendFile(path.resolve(__dirname, 'public', 'index.html'));
});

// Socket.io setup
const io=new Server(server);

io.on('connection',(socket)=>{
    console.log('a user connected', socket.id);
})
