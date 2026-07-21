import { useAuthStore } from "../store/useAuthStore";
import { useChatStore } from "../store/useChatStore";
import Sidebar from "../components/Sidebar";
import ChatContainer from "../components/ChatContainer";

const HomePage = () => {
  const { authUser } = useAuthStore();
  const { selectedUser } = useChatStore();

  return (
    <div className="container animate-fade-in" style={{ padding: '1rem 1.5rem', height: 'calc(100vh - 4rem)' }}>
      <div 
        className="glass-panel" 
        style={{ 
          display: 'flex', 
          height: '100%', 
          overflow: 'hidden',
          borderRadius: '16px',
        }}
      >
        <Sidebar />
        
        {selectedUser ? (
          <ChatContainer />
        ) : (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '2rem' }}>
            <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(99, 102, 241, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
              <span style={{ fontSize: '2rem' }}>👋</span>
            </div>
            <h2 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>Welcome, {authUser.username}!</h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '400px' }}>
              Select a conversation from the sidebar to start messaging.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;
