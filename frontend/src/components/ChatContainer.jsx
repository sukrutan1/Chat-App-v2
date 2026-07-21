import { useEffect, useRef } from "react";
import { useChatStore } from "../store/useChatStore";
import { useAuthStore } from "../store/useAuthStore";
import { Loader2 } from "lucide-react";
import MessageInput from "./MessageInput";

const ChatContainer = () => {
  const { messages, isMessagesLoading, selectedUser, subscribeToMessages, unsubscribeFromMessages } = useChatStore();
  const { authUser } = useAuthStore();
  const messagesEndRef = useRef(null);

  useEffect(() => {
    subscribeToMessages();
    return () => unsubscribeFromMessages();
  }, [subscribeToMessages, unsubscribeFromMessages]);

  useEffect(() => {
    // Scroll to bottom when messages change
    if (messagesEndRef.current && messages) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  if (isMessagesLoading) {
    return (
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Loader2 className="loader" style={{ border: 'none' }} size={32} />
      </div>
    );
  }

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Header */}
      <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', gap: '1rem', background: 'rgba(0,0,0,0.1)' }}>
        <img
          src={selectedUser.profilePic || "https://api.dicebear.com/7.x/adventurer/svg?seed=Felix"}
          alt={selectedUser.username}
          style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }}
        />
        <div>
          <h3 style={{ margin: 0, fontSize: '1.1rem' }}>{selectedUser.username}</h3>
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {messages.map((message, idx) => {
          const isMe = message.senderId === authUser._id;
          const showSeen = isMe && message.seen && idx === messages.length - 1; // Only show seen for the last message if it's sent by me
          
          return (
            <div key={message._id || idx} style={{ alignSelf: isMe ? 'flex-end' : 'flex-start', maxWidth: '70%', display: 'flex', flexDirection: 'column' }}>
              <div
                style={{
                  background: isMe ? 'var(--primary)' : 'var(--surface-color)',
                  color: isMe ? 'white' : 'var(--text-primary)',
                  padding: '0.75rem 1rem',
                  borderRadius: '16px',
                  borderBottomRightRadius: isMe ? 0 : '16px',
                  borderBottomLeftRadius: isMe ? '16px' : 0,
                  boxShadow: '0 1px 2px rgba(0,0,0,0.1)',
                  wordBreak: 'break-word'
                }}
              >
                {message.text}
              </div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '0.25rem', textAlign: isMe ? 'right' : 'left' }}>
                {new Date(message.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                {showSeen && <span style={{ marginLeft: '4px', color: 'var(--primary)' }}>• Seen</span>}
              </div>
            </div>
          );
        })}
        
        {messages.length === 0 && (
          <div style={{ textAlign: 'center', color: 'var(--text-secondary)', margin: 'auto' }}>
            No messages yet. Send a message to start the conversation!
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <MessageInput />
    </div>
  );
};

export default ChatContainer;
