// Import required modules
const express = require('express');
const bodyParser = require('body-parser');
const http = require('http');
const socketIO = require('socket.io');
const event = require('../../../Models/eventModel/eventModel');
// Initialize express app and socket.io server
const app = express();
const server = http.createServer(app);
const io = socketIO(server);

// Use body-parser middleware to parse JSON requests
app.use(bodyParser.json());

// Event data
//const events = [  { id: 1, name: 'Event 1', organizer: 'Organizer 1' },  { id: 2, name: 'Event 2', organizer: 'Organizer 2' },  { id: 3, name: 'Event 3', organizer: 'Organizer 3' }];
event.find({},(err,events)=>{
    if(err){
        console.error('error getitng events', err);
        return;
    }
    startserver(events);
    
});
// API endpoints
startserver = (events) => {
    app.get('/api/events', (req, res) => {
        res.json(events);
  });
}

// Chat data
const chat = {};

// API endpoints
//app.get('/api/events', (req, res) => {
  //res.json(events);
//});

app.post('/api/chat/:eventId/:userId', (req, res) => {
  const { eventId, userId } = req.params;
  const message = req.body.message;

  if (!chat[eventId]) {
    chat[eventId] = {};
  }

  if (!chat[eventId][userId]) {
    chat[eventId][userId] = {};
  }

  chat[eventId][userId].push(message);

  io.to(eventId).emit('message', { userId, message });
  
  res.sendStatus(200);
});

// Socket.io eventsconst messageInput = document.getElementById('message-input');

/* code need to write on the client side so that the below code will execute without a error
messageInput.addEventListener('input', () => {
    socket.emit('typing', { eventId, userId });
  });
  
  socket.on('typing', ({ typingUserId }) => {
    if (typingUserId === userId) {
      console.log('typing....');
    } else {
      console.log(`EventID ${typingUserId} is typing`);
    }
  });*/
io.on('connection', socket => {
  const { eventId, userId } = socket.handshake.query;

  socket.join(eventId);

  socket.on('typing...', ({ eventId, userId }) => {
    socket.to(eventId).emit('typing', { typingUserId: userId });
  });

  if (chat[eventId] && chat[eventId][userId]) {
    chat[eventId][userId].forEach(message => {
      socket.emit('message', { userId, message });
    });
  }
});

// Start server
const port = process.env.PORT || 3000;
server.listen(port, () => console.log(`Server started on port ${port}`));
