const express = require("express");
const http = require("http");
const socketIo = require("socket.io");
const cors = require("cors");

const app = express();
const server = http.createServer(app);

// Enable CORS for Socket.io to allow requests from the React client running on a different port
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"],
  },
});

// Middleware setup
app.use(cors());
app.use(express.json());

// Store active users in memory - maps socket ID to username
// In a production app, you'd use a database like Redis or MongoDB
const activeUsers = new Map();

// Store chat message history - useful for showing recent messages to new users
// In production, this would be persisted in a database
const messageHistory = [];
const MAX_MESSAGES = 100; // Limit history to prevent memory bloat

// ===== SOCKET.IO CONNECTION HANDLERS =====

io.on("connection", (socket) => {
  console.log(`[${new Date().toLocaleTimeString()}] New user connected: ${socket.id}`);

  // Handle user authentication - when a user enters their name and joins the chat
  socket.on("user_join", (username) => {
    // Store the user in our active users map
    activeUsers.set(socket.id, username);

    console.log(`${username} joined the chat`);

    // Notify all connected clients about the user joining
    io.emit("user_joined", {
      username,
      activeUsersCount: activeUsers.size,
      message: `${username} joined the chat`,
      timestamp: new Date(),
    });

    // Send the message history to the newly connected user so they can see past conversations
    socket.emit("load_message_history", messageHistory);

    // Send updated active users list to all clients
    io.emit("active_users_update", {
      count: activeUsers.size,
      users: Array.from(activeUsers.values()),
    });
  });

  // Handle incoming chat messages
  socket.on("send_message", (data) => {
    const sender = activeUsers.get(socket.id);

    // If user is not in our active users list, reject the message (shouldn't happen normally)
    if (!sender) {
      socket.emit("error", "User not authenticated");
      return;
    }

    // Create a structured message object with metadata
    const message = {
      id: Date.now(), // Simple unique ID using timestamp
      sender,
      text: data.text,
      timestamp: new Date(),
      socketId: socket.id, // Used on client-side to distinguish sent vs received messages
    };

    // Add the message to history (trim if exceeds max length)
    messageHistory.push(message);
    if (messageHistory.length > MAX_MESSAGES) {
      messageHistory.shift(); // Remove oldest message if history gets too large
    }

    console.log(`[${message.timestamp.toLocaleTimeString()}] ${sender}: ${data.text}`);

    // Broadcast the message to ALL connected clients (including the sender)
    // This ensures the sender sees their message appear instantly too
    io.emit("receive_message", message);
  });

  // Handle user typing indicator - broadcasts to other users that someone is typing
  socket.on("typing", () => {
    const username = activeUsers.get(socket.id);
    // Broadcast to everyone except the sender to avoid duplicate UI updates
    socket.broadcast.emit("user_typing", { username });
  });

  // Handle when user stops typing
  socket.on("stop_typing", () => {
    const username = activeUsers.get(socket.id);
    socket.broadcast.emit("user_stopped_typing", { username });
  });

  // Handle user disconnect - cleanup when user leaves or disconnects
  socket.on("disconnect", () => {
    const username = activeUsers.get(socket.id);

    if (username) {
      // Remove the user from active users map
      activeUsers.delete(socket.id);

      console.log(`${username} disconnected`);

      // Notify all remaining users that someone left
      io.emit("user_left", {
        username,
        activeUsersCount: activeUsers.size,
        message: `${username} left the chat`,
        timestamp: new Date(),
      });

      // Update active users list for all remaining clients
      io.emit("active_users_update", {
        count: activeUsers.size,
        users: Array.from(activeUsers.values()),
      });
    }
  });

  // Handle connection errors
  socket.on("error", (error) => {
    console.error(`Socket error for ${socket.id}:`, error);
  });
});

// Simple health check endpoint (useful for monitoring)
app.get("/health", (req, res) => {
  res.json({
    status: "Server is running",
    activeUsers: activeUsers.size,
    messageCount: messageHistory.length,
  });
});

// Start the server on port 4000
const PORT = process.env.PORT || 4000;
server.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════╗
║     Chat Server Running on Port ${PORT}       ║
║   Connect to: http://localhost:${PORT}      ║
╚════════════════════════════════════════╝
  `);
});
