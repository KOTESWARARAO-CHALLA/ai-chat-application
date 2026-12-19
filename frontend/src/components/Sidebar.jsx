
import { Plus, MessageSquare, Sparkles } from "lucide-react";

function Sidebar({
  chats,
  activeChatId,
  onNewChat,
  onSelectChat,
}) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-logo">
          <Sparkles size={21} />
        </div>
        <span>KR AI</span>
      </div>

      <button className="new-chat" onClick={onNewChat}>
        <Plus size={19} />
        <span>New Chat</span>
      </button>

      <div className="history-section">
        <p className="history-heading">YOUR CHATS</p>

        <div className="history-list">
          {chats.map((chat) => (
            <button
              key={chat.id}
              className={`history-item ${
                activeChatId === chat.id ? "active" : ""
              }`}
              onClick={() => onSelectChat(chat.id)}
              title={chat.title}
            >
              <MessageSquare size={16} />
              <span>{chat.title}</span>
            </button>
          ))}
        </div>

        {chats.length === 0 && (
          <p className="empty-history">
            Your conversations will appear here.
          </p>
        )}
      </div>

      <div className="sidebar-footer">
        <span>KR AI</span>
        <span>AI Assistant</span>
      </div>
    </aside>
  );
}

export default Sidebar;
