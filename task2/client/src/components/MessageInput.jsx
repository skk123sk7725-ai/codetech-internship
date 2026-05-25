import React, { useState, useRef, useEffect } from "react";

function MessageInput({ onSendMessage, onUserTyping }) {
  // State to hold the current text being typed in the input field
  const [messageText, setMessageText] = useState("");

  // Reference to the textarea for focus management
  // Useful for focusing the input after sending a message or on mount
  const inputRef = useRef(null);

  // Reference to store a typing timeout
  // Used to track when user stops typing and emit stop_typing event
  const typingTimeoutRef = useRef(null);

  // Focus the input field on component mount for better UX
  // User can start typing immediately without clicking the input
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Handle changes to the message input field
  const handleInputChange = (e) => {
    // Update state with current input value
    setMessageText(e.target.value);

    // Emit typing indicator to other users
    onUserTyping();

    // Clear any existing timeout for stopping typing indicator
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    // Set a timeout to clear typing indicator if user doesn't type for 1 second
    // This prevents lingering "typing" indicators if stop_typing event doesn't fire properly
    typingTimeoutRef.current = setTimeout(() => {
      // Typing indicator will be cleared after timeout
    }, 1000);
  };

  // Handle form submission when user presses Enter or clicks Send
  const handleSubmit = (e) => {
    e.preventDefault();

    // Trim whitespace and validate message is not empty
    const trimmedMessage = messageText.trim();
    if (trimmedMessage.length === 0) {
      return; // Don't send empty messages
    }

    // Call parent component's handler to send the message
    // This emits the message to the server via Socket.io
    onSendMessage(trimmedMessage);

    // Clear the input field after sending
    setMessageText("");

    // Clear any typing timeouts since message has been sent
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    // Re-focus the input field so user can continue typing
    // This improves UX by keeping focus on the input
    inputRef.current?.focus();
  };

  // Allow sending message by pressing Ctrl+Enter or Shift+Enter
  // Regular Enter submits for single-line messages, making it quick and intuitive
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
    // Allow Shift+Enter for multi-line messages
  };

  return (
    // Container for message input - sits at bottom of chat
    <form
      onSubmit={handleSubmit}
      className="flex items-end gap-2 p-4 bg-white border-t border-gray-300"
    >
      {/* Textarea for message input - supports multi-line messages */}
      <div className="flex-1">
        <textarea
          ref={inputRef}
          value={messageText}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          placeholder="Type a message... (Press Enter to send, Shift+Enter for new line)"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 resize-none"
          rows="3"
        />
      </div>

      {/* Send button - uses distinctive color to indicate primary action */}
      <button
        type="submit"
        disabled={messageText.trim().length === 0} // Disable when no message
        className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition"
      >
        Send
      </button>
    </form>
  );
}

export default MessageInput;
