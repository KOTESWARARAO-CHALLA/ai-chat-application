
import { useState } from "react";
import { ArrowUp } from "lucide-react";

function ChatInput({ onSend, loading }) {
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmed = message.trim();

    if (!trimmed || loading) return;

    onSend(trimmed);
    setMessage("");
  };

  return (
    <form className="composer" onSubmit={handleSubmit}>
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSubmit(e);
          }
        }}
        placeholder="Message KR AI..."
        rows={1}
        disabled={loading}
      />

      <button
        type="submit"
        disabled={!message.trim() || loading}
        aria-label="Send message"
      >
        <ArrowUp size={21} />
      </button>
    </form>
  );
}

export default ChatInput;
