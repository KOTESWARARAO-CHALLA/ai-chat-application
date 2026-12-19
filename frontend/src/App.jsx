
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";
import { sendMessage } from "./services/api";
import "./App.css";

function App() {
  const [chats, setChats] = useState([]);
  const [activeChatId, setActiveChatId] = useState(
    () => Date.now()
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const activeChat = chats.find(
    (chat) => chat.id === activeChatId
  );

  const messages = activeChat?.messages || [];

  const handleNewChat = () => {
    setActiveChatId(Date.now());
    setError("");
  };

  const handleSelectChat = (id) => {
    setActiveChatId(id);
    setError("");
  };

  const handleSend = async (message) => {
    if (loading) return;

    const chatId = activeChatId;

    const userMessage = {
      role: "user",
      content: message,
    };

    setChats((previous) => {
      const existing = previous.find(
        (chat) => chat.id === chatId
      );

      if (existing) {
        return previous.map((chat) =>
          chat.id === chatId
            ? {
                ...chat,
                messages: [...chat.messages, userMessage],
              }
            : chat
        );
      }

      return [
        {
          id: chatId,
          title:
            message.length > 35
              ? message.slice(0, 35) + "..."
              : message,
          messages: [userMessage],
        },
        ...previous,
      ];
    });

    setLoading(true);
    setError("");

    try {
      const data = await sendMessage(message);

      setChats((previous) =>
        previous.map((chat) =>
          chat.id === chatId
            ? {
                ...chat,
                messages: [
                  ...chat.messages,
                  {
                    role: "assistant",
                    content: data.response,
                  },
                ],
              }
            : chat
        )
      );
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.detail ||
        "Unable to connect to KR AI."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-layout">
      <Sidebar
        chats={chats}
        activeChatId={activeChatId}
        onNewChat={handleNewChat}
        onSelectChat={handleSelectChat}
      />

      <ChatWindow
        messages={messages}
        loading={loading}
        error={error}
        onSend={handleSend}
      />
    </div>
  );
}

export default App;
