import React, { useState } from "react";

function UserAuth({ onUserJoin }) {
  // State to hold the username input by the user
  const [inputValue, setInputValue] = useState("");

  // Handle form submission when user enters name and submits
  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate that username is not empty and not just whitespace
    const trimmedUsername = inputValue.trim();
    if (trimmedUsername.length === 0) {
      alert("Please enter a valid username");
      return;
    }

    // Call parent component's handler to join the chat
    // This will set authenticated state to true and emit the user_join event to server
    onUserJoin(trimmedUsername);

    // Clear the input field after joining
    setInputValue("");
  };

  return (
    // Full screen container with gradient background for modern UI
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500">
      {/* Central card with sign-in form */}
      <div className="w-full max-w-md p-8 bg-white rounded-2xl shadow-2xl">
        {/* Header section with title */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Welcome to Chat</h1>
          <p className="text-gray-600">Join the conversation in real-time</p>
        </div>

        {/* Form to collect username */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Username input field */}
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">
              Enter Your Name
            </label>
            <input
              id="username"
              type="text"
              placeholder="e.g., John Doe"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition"
              autoFocus
            />
          </div>

          {/* Submit button */}
          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold rounded-lg hover:shadow-lg transition transform hover:scale-105"
          >
            Enter Chat
          </button>
        </form>

        {/* Footer info */}
        <p className="mt-6 text-center text-sm text-gray-500">
          You'll join the chat as soon as you enter your name
        </p>
      </div>
    </div>
  );
}

export default UserAuth;
