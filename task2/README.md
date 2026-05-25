# Real-Time Chat Application 💬

A professional, responsive real-time chat application built with React.js, Socket.io, and Node.js. This project demonstrates modern web development practices including WebSocket communication, component-based architecture, and professional code organization.

## Features ✨

- **Real-Time Messaging**: Instant message delivery using WebSockets (Socket.io)
- **User Authentication**: Simple mock authentication with username entry
- **Active Users Display**: See who's currently online in the sidebar
- **Message History**: View conversation history from when you join
- **Typing Indicator**: See when other users are typing
- **Responsive Design**: Modern UI built with Tailwind CSS
- **Professional Code**: Well-commented, clean, and maintainable code following industry standards

## Project Structure 📁

```
task2/
├── server/                    # Backend - Node.js/Express/Socket.io
│   ├── server.js             # Main server file with Socket.io handlers
│   └── package.json          # Server dependencies
│
├── client/                    # Frontend - React with Vite
│   ├── public/
│   │   └── index.html        # HTML entry point
│   ├── src/
│   │   ├── components/       # Reusable React components
│   │   │   ├── ChatWindow.jsx        # Displays chat messages
│   │   │   ├── MessageInput.jsx      # Message input form
│   │   │   ├── UserAuth.jsx          # Login/username entry
│   │   │   └── Sidebar.jsx           # Active users display
│   │   ├── App.jsx           # Main app component
│   │   ├── main.jsx          # React app entry point
│   │   └── index.css         # Global styles
│   ├── package.json          # Client dependencies
│   ├── vite.config.js        # Vite build configuration
│   ├── tailwind.config.js    # Tailwind CSS configuration
│   └── postcss.config.js     # PostCSS configuration
│
└── README.md                 # This file
```

## Prerequisites 📋

Before you begin, ensure you have the following installed:
- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **Git** (optional, for cloning)

Verify installation:
```bash
node --version
npm --version
```

## Installation & Setup 🚀

### Step 1: Clone or Navigate to the Project

```bash
cd task2
```

### Step 2: Install Server Dependencies

Navigate to the server directory and install dependencies:

```bash
cd server
npm install
```

This will install:
- **express**: Web framework
- **socket.io**: WebSocket library for real-time communication
- **cors**: Cross-Origin Resource Sharing middleware
- **nodemon** (dev): Auto-restart server on file changes

### Step 3: Install Client Dependencies

Open a **new terminal** and navigate to the client directory:

```bash
cd client
npm install
```

This will install:
- **react**: UI library
- **socket.io-client**: Client-side WebSocket library
- **vite**: Modern bundler and dev server
- **tailwindcss**: Utility-first CSS framework

## Running the Application 🏃

You'll need **two terminal windows/tabs** - one for the server and one for the client.

### Terminal 1: Start the Server

```bash
cd server
npm start
```

Expected output:
```
╔════════════════════════════════════════╗
║     Chat Server Running on Port 4000       ║
║   Connect to: http://localhost:4000      ║
╚════════════════════════════════════════╝
```

The server is now listening on `http://localhost:4000` for Socket.io connections.

**For Development with Auto-Reload** (requires nodemon):
```bash
npm run dev
```

### Terminal 2: Start the Client

```bash
cd client
npm run dev
```

Expected output:
```
  VITE v4.3.9  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  press h to show help
```

Open your browser and navigate to `http://localhost:3000/` 🎉

## How to Use 💡

1. **Enter Your Name**: When you first load the app, you'll see the authentication screen. Enter a username and click "Enter Chat"

2. **Send Messages**: Type in the message input box at the bottom and press:
   - **Enter** to send single-line message
   - **Shift+Enter** for multi-line messages
   - Or click the "Send" button

3. **See Active Users**: Check the sidebar on the left to see who's currently online

4. **Typing Indicator**: When you or other users are typing, a "typing" indicator appears in the chat

5. **Join/Leave Notifications**: System messages notify the chat when users join or leave

## Code Architecture 🏗️

### Server Architecture (server.js)

**Socket Events Handled:**
- `user_join`: User authentication and join
- `send_message`: Broadcasting messages to all users
- `typing` / `stop_typing`: Typing indicators
- `disconnect`: User leaves chat
- `error`: Error handling

**Key Features:**
- In-memory storage of active users and message history
- Automatic message history sent to new users
- Connection pooling and cleanup

### Client Architecture (React Components)

**Component Breakdown:**

1. **App.jsx** (Main Container)
   - Manages Socket.io connection lifecycle
   - Handles state for messages, users, and authentication
   - Coordinates between child components

2. **UserAuth.jsx** (Authentication Screen)
   - User name entry form
   - Validation and submission
   - Modern gradient UI

3. **ChatWindow.jsx** (Message Display)
   - Renders all messages with auto-scroll
   - Distinguishes sent vs. received messages
   - Displays typing indicator
   - Shows system messages

4. **MessageInput.jsx** (Input Area)
   - Textarea for message composition
   - Enter/Shift+Enter handling
   - Emits typing indicator
   - Form validation

5. **Sidebar.jsx** (User List)
   - Displays active users with online status
   - Shows active user count
   - Highlights current user

## Technology Stack 🛠️

### Backend
- **Node.js**: JavaScript runtime
- **Express**: Web framework
- **Socket.io**: WebSocket library for real-time bi-directional communication
- **CORS**: Handles cross-origin requests

### Frontend
- **React 18**: UI library with modern hooks
- **Socket.io Client**: WebSocket client library
- **Tailwind CSS**: Utility-first CSS framework
- **Vite**: Next-generation build tool and dev server

### Styling
- **Tailwind CSS**: Responsive, modern utility classes
- **PostCSS**: CSS transformations
- **Autoprefixer**: Browser compatibility

## Key Features Explained 🎯

### Real-Time Communication
The app uses Socket.io WebSockets for instant, bi-directional communication between client and server. This eliminates the need for polling and ensures messages appear instantly.

### Message History
When a new user connects, the server sends them the last 100 messages, so they can see the conversation context.

### Typing Indicator
When users type, they emit a `typing` event. The server broadcasts this to other users, creating an engaging experience similar to WhatsApp or Slack.

### Auto-Scroll
The ChatWindow component automatically scrolls to the latest message whenever new messages arrive, keeping focus on the newest content.

### Component Separation
Each component has a single responsibility:
- Authentication
- Message display
- Message input
- User list

This makes the code maintainable and easy to extend.

## Browser Compatibility 🌐

- Chrome/Edge (v90+)
- Firefox (v88+)
- Safari (v14+)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Troubleshooting 🔧

### "Connection refused" error
- Make sure the server is running on port 4000
- Check that the server started successfully
- Verify CORS settings if running on different machines

### Messages not appearing
- Check browser console for errors (F12 → Console)
- Ensure Socket.io connection is established (check Network tab)
- Verify message format is correct

### Styling not loading
- Clear browser cache (Ctrl+Shift+Delete or Cmd+Shift+Delete)
- Make sure Tailwind CSS is built (run `npm install` in client)

### Port already in use
- Server: Change `PORT` in server.js
- Client: Vite will automatically use next available port or specify with `--port 3001`

## Future Enhancement Ideas 💭

1. **Persistent Database**: Store messages in MongoDB/PostgreSQL
2. **User Accounts**: Add sign-up/login with authentication
3. **Private Messages**: Direct messaging between users
4. **Message Reactions**: Emoji reactions to messages
5. **File Sharing**: Upload and share images/documents
6. **User Profiles**: Profile pictures and status messages
7. **Admin Panel**: Moderation and user management
8. **Encryption**: End-to-end message encryption
9. **Mobile App**: React Native version
10. **Analytics**: Track user activity and metrics

## Contributing 🤝

This is a learning project for the CODTECH internship. Feedback and improvements are welcome!

## License 📄

This project is open-source and available for educational purposes.

## Support & Contact 📧

For questions or issues, please check the code comments or create an issue.

---

**Happy Chatting!** 🚀

Built with ❤️ for the CODTECH Internship Program
