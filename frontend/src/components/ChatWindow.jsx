
import { useEffect, useRef } from "react";
import { Bot, User, Sparkles } from "lucide-react";
import ChatInput from "./ChatInput";
import MarkdownRenderer from './MarkdownRenderer';
function ChatWindow({ messages, loading, error, onSend }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  return (
    <main className="chat-window">
      <header className="chat-header">
        <div>
          <Sparkles size={17} />
          <span>KR AI</span>
        </div>
        <span className="assistant-label">AI Assistant</span>
      </header>

      <section className="chat-body">
        {messages.length === 0 ? (
          <div className="empty-chat">
            <div className="welcome-logo">
              <Sparkles size={30} />
            </div>

            <h1>Welcome to KR AI</h1>
            <p>What would you like to talk about today?</p>
          </div>
        ) : (
          <div className="messages">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`message ${message.role}`}
              >
                <div className="message-avatar">
                  {message.role === "user" ? (
                    <User size={18} />
                  ) : (
                    <Bot size={19} />
                  )}
                </div>

                <div className="message-content">
                  <span className="message-name">
                    {message.role === "user" ? "You" : "KR AI"}
                  </span>

                  <MarkdownRenderer content={message.content} />
                </div>
              </div>
            ))}

            {loading && (
              <div className="message assistant">
                <div className="message-avatar">
                  <Bot size={19} />
                </div>
                <div className="message-content">
                  <span className="message-name">KR AI</span>
                  <p className="thinking">Thinking...</p>
                </div>
              </div>
            )}

            {error && <p className="error-message">{error}</p>}

            <div ref={bottomRef} />
          </div>
        )}
      </section>

      <footer className="chat-footer">
        <ChatInput onSend={onSend} loading={loading} />
        <p>KR AI can make mistakes. Verify important information.</p>
      </footer>
    </main>
  );
}

export default ChatWindow;
