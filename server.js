// Import required modules
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');


const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static('public'));

let counter = 0;

// Listen for new client connections
io.on('connection', (socket) => {
    console.log('A user connected');

    // Send the current counter value to the newly connected client
    socket.emit('update', counter);

    // Listen for increment requests from clients
    socket.on('increment', () => {
        counter++; // Increase the counter
        io.emit('update', counter); // Broadcast new value to all clients
    });

    // Listen for reset requests
    socket.on('reset', () => {
        counter = 0;
        io.emit('update', counter);
    });

    // When a client disconnects
    socket.on('disconnect', () => {
        console.log('A user disconnected');
    });
});

// Start the server
const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});