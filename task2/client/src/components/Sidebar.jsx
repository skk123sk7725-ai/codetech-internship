import React from "react";

function Sidebar({ users, activeUsersCount, currentUser }) {
  return (
    // Sidebar container - fixed width, taking up left portion of screen
    // Hidden on mobile for responsive design (can add md:block for medium screens+)
    <div className="w-64 bg-gray-800 text-white flex flex-col">
      {/* Header section of sidebar */}
      <div className="p-6 border-b border-gray-700">
        <h2 className="text-xl font-bold mb-2">Chat Room</h2>
        {/* Display active users count - gives users a sense of room activity */}
        <div className="text-sm text-gray-400">
          <span className="inline-block w-3 h-3 bg-green-500 rounded-full mr-2"></span>
          {activeUsersCount} {activeUsersCount === 1 ? "person" : "people"} online
        </div>
      </div>

      {/* Active users list section */}
      <div className="flex-1 overflow-y-auto p-4">
        <h3 className="text-sm font-semibold text-gray-300 mb-4">Online Users</h3>

        {users.length === 0 ? (
          // Empty state when no users are online
          <p className="text-sm text-gray-500">No users online yet</p>
        ) : (
          // List of online users
          <ul className="space-y-2">
            {users.map((user) => (
              <li
                key={user}
                className={`px-3 py-2 rounded text-sm flex items-center ${
                  user === currentUser
                    ? // Highlight current user with different styling
                      "bg-blue-600 font-semibold"
                    : // Regular styling for other users
                      "hover:bg-gray-700 transition"
                }`}
              >
                {/* Green dot indicator showing user is online */}
                <span className="inline-block w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                {user}
                {/* Badge showing current user */}
                {user === currentUser && <span className="ml-auto text-xs bg-blue-800 px-2 py-1 rounded">(You)</span>}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Footer with info */}
      <div className="p-4 border-t border-gray-700 text-xs text-gray-400">
        <p>Real-time chat powered by Socket.io</p>
      </div>
    </div>
  );
}

export default Sidebar;
