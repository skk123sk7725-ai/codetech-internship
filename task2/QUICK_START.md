# Quick Start Guide ⚡

Get the Real-Time Chat Application running in 5 minutes!

## Prerequisites Check ✅

```bash
node --version  # Should be v14 or higher
npm --version   # Should be v6 or higher
```

## Step-by-Step Setup

### 1. Install Server Dependencies (Terminal 1)
```bash
cd server
npm install
```

### 2. Install Client Dependencies (Terminal 2)
```bash
cd client
npm install
```

### 3. Start Server (in Terminal 1 from step 1)
```bash
npm start
```

You should see:
```
╔════════════════════════════════════════╗
║     Chat Server Running on Port 4000       ║
║   Connect to: http://localhost:4000      ║
╚════════════════════════════════════════╝
```

### 4. Start Client (in Terminal 2 from step 2)
```bash
npm run dev
```

You should see:
```
VITE v4.3.9  ready in 500 ms
➜  Local:   http://localhost:3000/
```

### 5. Open Browser 🎉
Navigate to: http://localhost:3000/

## Testing the Chat

1. **Open Multiple Browser Tabs/Windows** - Open the URL in 2-3 different tabs or windows
2. **Enter Different Names** - In each window, enter a unique username
3. **Send Messages** - Type and send messages, they should appear instantly in all windows
4. **Watch Typing Indicator** - Start typing and you'll see a typing indicator appear
5. **See Active Users** - Check the sidebar to see all active users

## Common Commands

### Development with Auto-Reload
Server:
```bash
cd server
npm run dev  # Requires nodemon to be installed
```

Client (always has hot-reload):
```bash
cd client
npm run dev
```

### Build for Production
```bash
cd client
npm run build  # Creates optimized dist/ folder
```

### Stop Servers
Press `Ctrl+C` in each terminal

## Project Highlights

✅ **Fully Commented Code** - Every function and component explained
✅ **Professional Structure** - Well-organized folder layout
✅ **Modern Stack** - React 18, Vite, Tailwind CSS
✅ **Real-Time** - WebSocket-based with Socket.io
✅ **Responsive** - Works on desktop and mobile
✅ **Production Ready** - Error handling, cleanup, memory management

## File Overview

| File | Purpose |
|------|---------|
| `server/server.js` | Main Socket.io server with all event handlers |
| `client/src/App.jsx` | Main React component managing state and Socket.io |
| `client/src/components/ChatWindow.jsx` | Displays messages with auto-scroll |
| `client/src/components/MessageInput.jsx` | Input form and typing detection |
| `client/src/components/UserAuth.jsx` | Login screen |
| `client/src/components/Sidebar.jsx` | Active users list |

## Key Features Working

- ✅ User join/leave notifications
- ✅ Real-time message delivery
- ✅ Typing indicators
- ✅ Message history
- ✅ Active users display
- ✅ Auto-scroll to latest message
- ✅ Responsive design

## Need Help?

1. **Check the README.md** for detailed documentation
2. **Check console errors** - Open DevTools (F12) → Console
3. **Check Network tab** - Verify Socket.io connection
4. **Verify ports** - Server on 4000, Client on 3000
5. **Restart both servers** - Kill and restart

## Next Steps

- Add more features (see README.md "Future Enhancements")
- Deploy to production
- Add database persistence
- Build mobile app with React Native

---

**Happy Coding!** 🚀
