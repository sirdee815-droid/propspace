import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { updateProfile, changePassword } from '../../api/user.api';
import InputField from '../../components/ui/InputField';
import ErrorBanner from '../../components/ui/ErrorBanner';
import toast from 'react-hot-toast';

const ProfilePage = () => {
  const { user, updateUser } = useAuth();

  const [profile, setProfile] = useState({ name: user?.name || '', phone: user?.phone || '', avatarUrl: user?.avatarUrl || '' });
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileError, setProfileError] = useState('');

  const [pwForm, setPwForm] = useState({ oldPassword: '', newPassword: '', confirmPassword: '' });
  const [pwErrors, setPwErrors] = useState({});
  const [pwLoading, setPwLoading] = useState(false);
  const [pwError, setPwError] = useState('');

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setProfileError('');
    setProfileLoading(true);
    try {
      const { data } = await updateProfile(profile);
      updateUser(data);
      toast.success('Profile updated');
    } catch (err) {
      setProfileError(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setProfileLoading(false);
    }
  };

  const validatePw = () => {
    const e = {};
    if (!pwForm.oldPassword) e.oldPassword = 'Old password is required';
    if (!pwForm.newPassword) e.newPassword = 'New password is required';
    else if (pwForm.newPassword.length < 8) e.newPassword = 'Must be at least 8 characters';
    if (pwForm.newPassword !== pwForm.confirmPassword) e.confirmPassword = 'Passwords do not match';
    return e;
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    const errs = validatePw();
    if (Object.keys(errs).length) { setPwErrors(errs); return; }
    setPwErrors({});
    setPwError('');
    setPwLoading(true);
    try {
      await changePassword({ oldPassword: pwForm.oldPassword, newPassword: pwForm.newPassword });
      toast.success('Password changed successfully');
      setPwForm({ oldPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      setPwError(err.response?.data?.message || 'Failed to change password');
    } finally {
      setPwLoading(false);
    }
  };

  const setPw = (field) => (e) => setPwForm({ ...pwForm, [field]: e.target.value });

  return (
    <div className="max-w-xl flex flex-col gap-8">
      <h1 className="text-2xl font-bold text-gray-800">Account Settings</h1>

      {/* Profile Section */}
      <section className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <h2 className="font-semibold text-gray-700 mb-4">Profile Information</h2>
        {profileError && <div className="mb-4"><ErrorBanner message={profileError} /></div>}
        <form onSubmit={handleProfileSave} className="flex flex-col gap-4">
          <InputField label="Display Name" placeholder="John Doe" value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} />
          <InputField label="Phone Number" placeholder="+1 234 567 8900" value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} />
          <InputField label="Avatar URL" placeholder="https://..." value={profile.avatarUrl} onChange={(e) => setProfile({ ...profile, avatarUrl: e.target.value })} />
          <button type="submit" disabled={profileLoading} className="btn-primary w-fit">
            {profileLoading ? 'Saving...' : 'Save Profile'}
          </button>
        </form>
      </section>

      {/* Password Section */}
      <section className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <h2 className="font-semibold text-gray-700 mb-4">Change Password</h2>
        {pwError && <div className="mb-4"><ErrorBanner message={pwError} /></div>}
        <form onSubmit={handlePasswordChange} className="flex flex-col gap-4">
          <InputField label="Current Password" type="password" placeholder="••••••••" value={pwForm.oldPassword} onChange={setPw('oldPassword')} error={pwErrors.oldPassword} />
          <InputField label="New Password" type="password" placeholder="Min 8 characters" value={pwForm.newPassword} onChange={setPw('newPassword')} error={pwErrors.newPassword} />
          <InputField label="Confirm New Password" type="password" placeholder="••••••••" value={pwForm.confirmPassword} onChange={setPw('confirmPassword')} error={pwErrors.confirmPassword} />
          <button type="submit" disabled={pwLoading} className="btn-primary w-fit">
            {pwLoading ? 'Updating...' : 'Change Password'}
          </button>
        </form>
      </section>
    </div>
  );
};

export default ProfilePage;
