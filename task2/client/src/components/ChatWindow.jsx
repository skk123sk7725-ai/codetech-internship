import React, { useEffect, useRef } from "react";

function ChatWindow({ messages, currentUser, isTyping }) {
  // Reference to the messages container so we can auto-scroll to the bottom
  // This provides a better UX by showing the latest messages without manual scrolling
  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom whenever new messages arrive
  // The useEffect hook watches the messages array and scrolls whenever it changes
  // This ensures users always see the most recent messages
  useEffect(() => {
    // Scroll to the bottom smoothly for a polished feel
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    // Container for all messages - takes up most of the screen
    <div className="flex-1 overflow-y-auto bg-white p-6 space-y-4">
      {messages.length === 0 ? (
        // Empty state - show when no messages exist yet
        <div className="flex items-center justify-center h-full">
          <div className="text-center">
            <p className="text-gray-400 text-xl">No messages yet. Say hello! 👋</p>
          </div>
        </div>
      ) : (
        // Render each message
        messages.map((message) => {
          // Check if this is a system message (user joined/left) or a regular chat message
          if (message.isSystem) {
            return (
              // System message styling - centered gray text to indicate system events
              <div key={message.id} className="flex justify-center py-2">
                <p className="text-sm text-gray-400 italic">
                  {message.text}
                </p>
              </div>
            );
          }

          // Determine if message was sent by current user or received from someone else
          // This affects alignment and styling (sent messages on right, received on left)
          const isSentMessage = message.sender === currentUser;

          return (
            <div
              key={message.id}
              className={`flex ${isSentMessage ? "justify-end" : "justify-start"}`}
            >
              {/* Message bubble with different styling for sent vs received */}
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                  isSentMessage
                    ? // Sent message: blue background on the right
                      "bg-blue-500 text-white rounded-br-none"
                    : // Received message: gray background on the left
                      "bg-gray-200 text-gray-900 rounded-bl-none"
                }`}
              >
                {/* Show sender name only for received messages (sent messages are obviously from current user) */}
                {!isSentMessage && (
                  <p className="text-xs font-semibold text-gray-700 mb-1">{message.sender}</p>
                )}

                {/* Message text content */}
                <p className="break-words">{message.text}</p>

                {/* Timestamp in small text for reference */}
                <p className="text-xs mt-1 opacity-70">
                  {new Date(message.timestamp).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>
          );
        })
      )}

      {/* Typing indicator - shown when another user is actively typing */}
      {isTyping && (
        <div className="flex justify-start">
          <div className="bg-gray-200 text-gray-900 px-4 py-2 rounded-lg rounded-bl-none">
            <p className="text-xs font-semibold text-gray-700 mb-1">{isTyping}</p>
            {/* Three dots animation showing someone is typing */}
            <div className="flex space-x-1">
              <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></span>
              <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></span>
              <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></span>
            </div>
          </div>
        </div>
      )}

      {/* Invisible element at bottom used for auto-scrolling */}
      {/* When messages update, this ref scrolls into view, keeping latest message visible */}
      <div ref={messagesEndRef} />
    </div>
  );
}

export default ChatWindow;
