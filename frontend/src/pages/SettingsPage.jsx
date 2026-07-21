import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import { PROFILE_PICS } from "../lib/constants";
import { Camera, User, Loader2 } from "lucide-react";
import toast from "react-hot-toast";

const SettingsPage = () => {
  const { authUser, updateProfile, isUpdatingProfile } = useAuthStore();
  const [formData, setFormData] = useState({
    username: authUser?.username || "",
    profilePic: authUser?.profilePic || PROFILE_PICS[0],
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.username.trim()) {
      return toast.error("Username cannot be empty");
    }
    await updateProfile(formData);
  };

  if (!authUser) return null;

  return (
    <div className="container animate-fade-in" style={{ padding: '2rem 1.5rem', maxWidth: '800px' }}>
      <div className="glass-panel" style={{ padding: '2.5rem' }}>
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>Profile Settings</h1>
          <p>Update your personal information and choose an avatar.</p>
        </div>

        <form onSubmit={handleSubmit}>
          
          <div className="form-group" style={{ marginBottom: '2.5rem' }}>
            <label className="form-label" style={{ marginBottom: '1rem' }}>Choose an Avatar</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
              {PROFILE_PICS.map((pic, idx) => (
                <div 
                  key={idx}
                  onClick={() => setFormData({ ...formData, profilePic: pic })}
                  style={{ 
                    cursor: 'pointer',
                    borderRadius: '50%',
                    padding: '4px',
                    border: formData.profilePic === pic ? '3px solid var(--primary)' : '3px solid transparent',
                    transition: 'all 0.2s ease',
                    background: formData.profilePic === pic ? 'rgba(99, 102, 241, 0.1)' : 'transparent'
                  }}
                >
                  <img 
                    src={pic} 
                    alt={`Avatar option ${idx + 1}`} 
                    style={{ width: '64px', height: '64px', borderRadius: '50%', objectFit: 'cover', background: 'rgba(255,255,255,0.05)' }}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="form-group" style={{ maxWidth: '400px' }}>
            <label className="form-label">Username</label>
            <div style={{ position: 'relative' }}>
              <User size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
              <input
                type="text"
                className="form-input"
                style={{ paddingLeft: '3rem' }}
                placeholder="johndoe"
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }} disabled={isUpdatingProfile}>
            {isUpdatingProfile ? (
              <>
                <Loader2 size={18} className="loader" style={{ border: 'none' }} />
                Saving...
              </>
            ) : (
              "Save Changes"
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default SettingsPage;
