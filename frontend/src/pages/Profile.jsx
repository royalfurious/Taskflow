import ProfileModal from "../components/ProfileModal.jsx";
import { useAuth } from "../contexts/AuthContext.jsx";
import { useState } from "react";
import { useNavigate } from "react-router-dom";


const Profile = () => {
  const { user, loading, refreshProfile } = useAuth();
  const [isOpen, setIsOpen] = useState(true);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  const handleSave = async (formData) => {
    setSaving(true);
    if (typeof refreshProfile === 'function') {
      await refreshProfile();
    }
    setSaving(false);
    return true;
  };

  const handleClose = () => {
    setIsOpen(false);
    setTimeout(() => {
      navigate('/app');
    }, 200);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-grid flex items-center justify-center">
        <div className="text-lg text-slate-500">Loading profile...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-grid flex items-center justify-center">
        <div className="text-lg text-slate-500">No profile data found.</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-grid flex items-center justify-center">
      <ProfileModal
        isOpen={isOpen}
        onClose={handleClose}
        user={user}
        onSave={handleSave}
        saving={saving}
      />
    </div>
  );
};

export default Profile;
