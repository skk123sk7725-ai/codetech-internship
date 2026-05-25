import React, { useState, useEffect, useRef } from "react";
import io from "socket.io-client";
import ChatWindow from "./components/ChatWindow";
import MessageInput from "./components/MessageInput";
import UserAuth from "./components/UserAuth";
import Sidebar from "./components/Sidebar";

// Initialize Socket.io connection to the server
// Connect to the Node.js/Socket.io server running on port 4000
const SOCKET_SERVER_URL = "http://localhost:4000";

function App() {
  // State management for the chat application
  const [socket, setSocket] = useState(null); // Socket.io instance
  const [username, setUsername] = useState(""); // Current user's username
  const [isAuthenticated, setIsAuthenticated] = useState(false); // Track if user has entered name
  const [messages, setMessages] = useState([]); // Array of all messages in conversation
  const [activeUsers, setActiveUsers] = useState([]); // List of currently online users
  const [activeUsersCount, setActiveUsersCount] = useState(0); // Count of online users
  const [isTyping, setIsTyping] = useState(null); // Username of person currently typing (null if nobody)
  const typingTimeoutRef = useRef(null); // Ref to clear typing timeout

  // Initialize Socket.io connection on component mount
  // This effect runs once when the app loads
  useEffect(() => {
    // Create a new Socket.io connection to the server
    const newSocket = io(SOCKET_SERVER_URL);

    // Handle successful connection
    newSocket.on("connect", () => {
      console.log("Connected to server:", newSocket.id);
    });

    // Handle receiving full message history when first connecting
    // This allows new users to see conversation history
    newSocket.on("load_message_history", (history) => {
      setMessages(history);
    });

    // Handle receiving new messages from other users or echo of own messages
    newSocket.on("receive_message", (message) => {
      setMessages((prev) => [...prev, message]);
    });

    // Handle user join notifications (someone new entered the chat)
    newSocket.on("user_joined", (data) => {
      console.log(`${data.username} joined`);
      setActiveUsersCount(data.activeUsersCount);

      // Show system message in chat that user joined
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          sender: "System",
          text: data.message,
          timestamp: data.timestamp,
          isSystem: true, // Flag to render differently in chat
        },
      ]);
    });

    // Handle user left notifications (someone disconnected)
    newSocket.on("user_left", (data) => {
      console.log(`${data.username} left`);
      setActiveUsersCount(data.activeUsersCount);

      // Show system message in chat that user left
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          sender: "System",
          text: data.message,
          timestamp: data.timestamp,
          isSystem: true,
        },
      ]);
    });

    // Handle active users list updates
    newSocket.on("active_users_update", (data) => {
      setActiveUsers(data.users);
      setActiveUsersCount(data.count);
    });

    // Handle typing indicator from other users
    newSocket.on("user_typing", (data) => {
      setIsTyping(data.username);
    });

    // Handle when another user stops typing
    newSocket.on("user_stopped_typing", () => {
      setIsTyping(null);
    });

    // Handle connection errors
    newSocket.on("error", (error) => {
      console.error("Socket error:", error);
    });

    // Handle disconnection
    newSocket.on("disconnect", () => {
      console.log("Disconnected from server");
    });

    // Save the socket instance in state for later use in other components
    setSocket(newSocket);

    // Cleanup function: Close socket connection when component unmounts
    // This prevents memory leaks and ensures proper cleanup when app closes
    return () => {
      newSocket.close();
    };
  }, []); // Empty dependency array means this runs once on mount

  // Handle user authentication - when user enters name and joins chat
  const handleUserJoin = (enteredUsername) => {
    // Store the username in state
    setUsername(enteredUsername);
    setIsAuthenticated(true);

    // Notify server that user has joined with their username
    // This event is handled in server.js in the "user_join" event handler
    if (socket) {
      socket.emit("user_join", enteredUsername);
    }
  };

  // Handle sending a new message to the chat
  const handleSendMessage = (messageText) => {
    // Validate that message is not empty or only whitespace
    if (!messageText.trim() || !socket) return;

    // Emit the message to the server
    // The server will broadcast it to all connected clients
    socket.emit("send_message", {
      text: messageText,
      timestamp: new Date(),
    });

    // Clear typing indicator when message is sent
    socket.emit("stop_typing");
    setIsTyping(null);
  };

  // Handle typing indicator - send to server when user is typing
  const handleUserTyping = () => {
    if (!socket) return;

    // Clear any existing typing timeout
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    // Emit typing event to server
    socket.emit("typing");

    // Set a timeout to automatically clear typing indicator after 2 seconds of inactivity
    // This prevents stuck "typing" indicators if the stop_typing event doesn't fire
    typingTimeoutRef.current = setTimeout(() => {
      socket.emit("stop_typing");
    }, 2000);
  };

  // If user hasn't entered their name yet, show the authentication screen
  if (!isAuthenticated) {
    return <UserAuth onUserJoin={handleUserJoin} />;
  }

  // Main chat interface - display chat window and sidebar
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar showing active users - responsive width */}
      <Sidebar users={activeUsers} activeUsersCount={activeUsersCount} currentUser={username} />

      {/* Main chat area - flex-1 to take remaining space */}
      <div className="flex flex-col flex-1">
        {/* Chat window displaying all messages */}
        <ChatWindow messages={messages} currentUser={username} isTyping={isTyping} />

        {/* Message input area where user types and sends messages */}
        <MessageInput onSendMessage={handleSendMessage} onUserTyping={handleUserTyping} />
      </div>
    </div>
  );
}

export default App;
