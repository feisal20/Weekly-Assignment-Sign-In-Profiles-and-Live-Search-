import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../auth/AuthProvider';
import { communities } from '../data';
export function ProfilePage() {
  const { user, updateProfile } = useAuth(); const [name, setName] = useState(user?.name ?? ''); const [bio, setBio] = useState(user?.bio ?? ''); const [location, setLocation] = useState(user?.location ?? ''); const [message, setMessage] = useState(''); const [error, setError] = useState('');
  useEffect(() => { setName(user?.name ?? ''); setBio(user?.bio ?? ''); setLocation(user?.location ?? ''); }, [user]);
  if (!user) return null;
  async function submit(event: FormEvent) { event.preventDefault(); setMessage(''); setError(''); try { await updateProfile({ name: name.trim(), bio: bio.trim(), location: location.trim() }); setMessage('Your profile has been saved.'); } catch (err) { setError(err instanceof Error ? err.message : 'Could not save profile.'); } }
  const joined = communities.filter((community) => user.joinedCommunityIds.includes(community.id));
  return <section className="profile-page"><span className="eyebrow">YOUR ACCOUNT</span><h1>Your profile</h1><p className="page-intro">Tell your communities a little about yourself.</p><div className="profile-layout"><form className="profile-form" onSubmit={submit}><label>Full name<input required value={name} onChange={(e) => setName(e.target.value)} /></label><label>Email address<input value={user.email} disabled /></label><label>Location<input placeholder="City, country" value={location} onChange={(e) => setLocation(e.target.value)} /></label><label>About you<textarea rows={5} maxLength={400} placeholder="A few words about yourself…" value={bio} onChange={(e) => setBio(e.target.value)} /></label>{message && <p className="form-success" role="status">{message}</p>}{error && <p className="form-error" role="alert">{error}</p>}<button className="primary-button">Save changes</button></form><aside className="joined-panel"><h2>Communities joined</h2>{joined.length ? joined.map((community) => <Link key={community.id} to={`/communities/${community.id}`}>{community.name}</Link>) : <p>You haven't joined any communities yet. <Link to="/communities">Explore the directory</Link>.</p>}</aside></div></section>;
}
