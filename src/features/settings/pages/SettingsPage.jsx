import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import api from '@services/api/axiosInstance';
import { Button } from '@components/common/Button/Button';
import { FormField } from '@components/common/FormField/FormField';
import { LoadingScreen } from '@components/common/LoadingScreen/LoadingScreen';
import { Avatar } from '@components/common/Avatar/Avatar';
import { HiOutlineCog, HiOutlineUser, HiOutlineLockClosed } from 'react-icons/hi';
import toast from 'react-hot-toast';

export default function SettingsPage() {
  const { user } = useSelector((s) => s.auth);
  const [tab, setTab] = useState('school');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [schoolSettings, setSchoolSettings] = useState({});
  const [profile, setProfile] = useState({});
  const [passwords, setPasswords] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });

  useEffect(() => {
    const load = async () => {
      try {
        const [settingsRes, profileRes] = await Promise.all([api.get('/settings'), api.get('/settings/profile')]);
        setSchoolSettings(settingsRes.data || {});
        setProfile(profileRes.data || {});
      } catch {} finally { setLoading(false); }
    };
    load();
  }, []);

  const saveSchool = async () => {
    setSaving(true);
    try { await api.put('/settings', schoolSettings); toast.success('Settings saved'); }
    catch { toast.error('Failed to save'); } finally { setSaving(false); }
  };

  const saveProfile = async () => {
    setSaving(true);
    try { await api.put('/settings/profile', profile); toast.success('Profile updated'); }
    catch { toast.error('Failed to update'); } finally { setSaving(false); }
  };

  const changePassword = async () => {
    if (!passwords.currentPassword || !passwords.newPassword) { toast.error('Please fill all fields'); return; }
    if (passwords.newPassword !== passwords.confirmPassword) { toast.error('Passwords do not match'); return; }
    if (passwords.newPassword.length < 6) { toast.error('Password must be at least 6 characters'); return; }
    setSaving(true);
    try {
      await api.post('/settings/change-password', { currentPassword: passwords.currentPassword, newPassword: passwords.newPassword });
      toast.success('Password changed');
      setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (e) { toast.error(e?.message || 'Failed to change password'); } finally { setSaving(false); }
  };

  if (loading) return <LoadingScreen />;

  const tabs = [
    ...(user?.role === 'admin' ? [{ key: 'school', label: 'School Settings', icon: HiOutlineCog }] : []),
    { key: 'profile', label: 'My Profile', icon: HiOutlineUser },
    { key: 'password', label: 'Change Password', icon: HiOutlineLockClosed },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div>
        <h1 style={{ fontSize: 24, fontWeight: 800, color: '#0f172a', margin: 0, letterSpacing: '-0.03em' }}>Settings</h1>
        <p style={{ fontSize: 14, color: '#64748b', margin: '2px 0 0' }}>Manage your account and preferences</p>
      </div>

      <div style={{ display: 'flex', gap: 8, borderBottom: '1px solid #e2e8f0', paddingBottom: 0 }}>
        {tabs.map(t => (
          <button key={t.key} onClick={() => setTab(t.key)} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '10px 16px', border: 'none', background: 'none', cursor: 'pointer', fontSize: 14, fontWeight: 600, color: tab === t.key ? '#4f46e5' : '#64748b', borderBottom: tab === t.key ? '2px solid #4f46e5' : '2px solid transparent', marginBottom: -1, transition: 'all 0.2s' }}>
            <t.icon size={16} /> {t.label}
          </button>
        ))}
      </div>

      {tab === 'school' && user?.role === 'admin' && (
        <div style={{ background: '#fff', borderRadius: 16, padding: 32, border: '1px solid #e2e8f0' }}>
          <h3 style={{ margin: '0 0 20px', fontSize: 18, fontWeight: 700, color: '#0f172a' }}>School Information</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <FormField label="School Name" name="schoolName" value={schoolSettings.schoolName || ''} onChange={(e) => setSchoolSettings({ ...schoolSettings, schoolName: e.target.value })} />
              <FormField label="Principal" name="principal" value={schoolSettings.principal || ''} onChange={(e) => setSchoolSettings({ ...schoolSettings, principal: e.target.value })} />
            </div>
            <FormField label="Address" name="address" value={schoolSettings.address || ''} onChange={(e) => setSchoolSettings({ ...schoolSettings, address: e.target.value })} />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
              <FormField label="Phone" name="phone" value={schoolSettings.phone || ''} onChange={(e) => setSchoolSettings({ ...schoolSettings, phone: e.target.value })} />
              <FormField label="Email" name="email" type="email" value={schoolSettings.email || ''} onChange={(e) => setSchoolSettings({ ...schoolSettings, email: e.target.value })} />
              <FormField label="Website" name="website" value={schoolSettings.website || ''} onChange={(e) => setSchoolSettings({ ...schoolSettings, website: e.target.value })} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
              <FormField label="Academic Year" name="academicYear" value={schoolSettings.academicYear || ''} onChange={(e) => setSchoolSettings({ ...schoolSettings, academicYear: e.target.value })} />
              <FormField label="Board" name="board" value={schoolSettings.board || ''} onChange={(e) => setSchoolSettings({ ...schoolSettings, board: e.target.value })} />
              <FormField label="Founded Year" name="foundedYear" value={schoolSettings.foundedYear || ''} onChange={(e) => setSchoolSettings({ ...schoolSettings, foundedYear: e.target.value })} />
            </div>
            <FormField label="Motto" name="motto" value={schoolSettings.motto || ''} onChange={(e) => setSchoolSettings({ ...schoolSettings, motto: e.target.value })} />
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <Button onClick={saveSchool} isLoading={saving}>Save Settings</Button>
            </div>
          </div>
        </div>
      )}

      {tab === 'profile' && (
        <div style={{ background: '#fff', borderRadius: 16, padding: 32, border: '1px solid #e2e8f0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 24 }}>
            <Avatar name={profile.name || user?.name} size="xl" />
            <div>
              <h3 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: '#0f172a' }}>{profile.name || user?.name}</h3>
              <p style={{ margin: '2px 0 0', fontSize: 14, color: '#64748b', textTransform: 'capitalize' }}>{profile.role || user?.role}</p>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <FormField label="First Name" name="firstName" value={profile.firstName || ''} onChange={(e) => setProfile({ ...profile, firstName: e.target.value })} />
              <FormField label="Last Name" name="lastName" value={profile.lastName || ''} onChange={(e) => setProfile({ ...profile, lastName: e.target.value })} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <FormField label="Email" name="email" type="email" value={profile.email || ''} onChange={(e) => setProfile({ ...profile, email: e.target.value })} disabled />
              <FormField label="Phone" name="phone" value={profile.phone || ''} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <Button onClick={saveProfile} isLoading={saving}>Update Profile</Button>
            </div>
          </div>
        </div>
      )}

      {tab === 'password' && (
        <div style={{ background: '#fff', borderRadius: 16, padding: 32, border: '1px solid #e2e8f0', maxWidth: 480 }}>
          <h3 style={{ margin: '0 0 20px', fontSize: 18, fontWeight: 700, color: '#0f172a' }}>Change Password</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <FormField label="Current Password" name="currentPassword" type="password" value={passwords.currentPassword} onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })} placeholder="Enter current password" required />
            <FormField label="New Password" name="newPassword" type="password" value={passwords.newPassword} onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })} placeholder="Enter new password" required />
            <FormField label="Confirm New Password" name="confirmPassword" type="password" value={passwords.confirmPassword} onChange={(e) => setPasswords({ ...passwords, confirmPassword: e.target.value })} placeholder="Confirm new password" required />
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <Button onClick={changePassword} isLoading={saving}>Change Password</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
