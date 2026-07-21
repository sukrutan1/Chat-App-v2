import { Link } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
import { LogOut, Settings, MessageSquare, User } from "lucide-react";

const Navbar = () => {
  const { authUser, logout } = useAuthStore();

  return (
    <header className="glass-panel" style={{ borderRadius: 0, borderTop: 0, borderLeft: 0, borderRight: 0, position: 'sticky', top: 0, zIndex: 100 }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '4rem' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', color: 'var(--text-primary)', fontWeight: 600, fontSize: '1.25rem' }}>
          <MessageSquare className="w-6 h-6" style={{ color: 'var(--primary)' }} />
          ChatApp
        </Link>

        <nav style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Link to="/settings" className="btn btn-ghost" style={{ textDecoration: 'none' }}>
            <Settings size={18} />
            <span style={{ display: 'none' }}>Settings</span>
          </Link>

          {authUser && (
            <>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(0,0,0,0.2)', padding: '0.25rem 0.75rem', borderRadius: '20px' }}>
                <img 
                  src={authUser.profilePic || "https://api.dicebear.com/7.x/adventurer/svg?seed=Felix"} 
                  alt={authUser.username} 
                  style={{ width: '24px', height: '24px', borderRadius: '50%', objectFit: 'cover' }}
                />
                <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>{authUser.username}</span>
              </div>
              <button className="btn btn-ghost" onClick={logout}>
                <LogOut size={18} />
                <span style={{ display: 'none' }}>Logout</span>
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
