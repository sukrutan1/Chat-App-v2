import { useState } from "react";
import { useChatStore } from "../store/useChatStore";
import { Send } from "lucide-react";

const MessageInput = () => {
  const [text, setText] = useState("");
  const { sendMessage } = useChatStore();

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    await sendMessage({ text: text.trim() });
    setText("");
  };

  return (
    <div style={{ padding: '1.5rem', borderTop: '1px solid var(--border-color)', background: 'rgba(0,0,0,0.1)' }}>
      <form onSubmit={handleSendMessage} style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <input
          type="text"
          className="form-input"
          style={{ flex: 1, borderRadius: '24px', padding: '0.75rem 1.5rem' }}
          placeholder="Type a message..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button
          type="submit"
          disabled={!text.trim()}
          style={{
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            background: text.trim() ? 'var(--primary)' : 'rgba(255,255,255,0.1)',
            color: 'white',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: text.trim() ? 'pointer' : 'not-allowed',
            transition: 'all 0.2s'
          }}
        >
          <Send size={20} style={{ transform: 'translateX(-1px)' }} />
        </button>
      </form>
    </div>
  );
};

export default MessageInput;
