import { ArrowLeft, MapPin, Users } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { useAuth } from '../auth/AuthProvider';
import { communities } from '../data';
export function CommunityPage() {
  const { id } = useParams<{ id: string }>(); const { user, joinCommunity } = useAuth();
  const community = communities.find((item) => item.id === id);
  if (!community) return <section className="not-found"><span className="eyebrow">COMMUNITY NOT FOUND</span><h1>We couldn't find that community.</h1><p>It may have moved, or the link may be out of date.</p><Link className="back-link" to="/communities"><ArrowLeft size={16} /> Back to communities</Link></section>;
  const joined = Boolean(user?.joinedCommunityIds.includes(community.id));
  async function join() { if (!user) return; await joinCommunity(community.id); }
  return <article className="community-detail"><Link className="back-link" to="/communities"><ArrowLeft size={16} /> All communities</Link><div className="detail-banner" style={{ background: community.accent }}><span>{community.name.split(' ').map((word) => word[0]).join('').slice(0, 2)}</span></div><span className="eyebrow">{community.category}</span><h1>{community.name}</h1><p className="detail-description">{community.description}</p><div className="detail-meta"><span><Users size={17} /> {community.members.toLocaleString()} members</span><span><MapPin size={17} /> {community.location}</span></div><div className="detail-panel"><h2>Welcome to {community.name}</h2><p>This is the community home. Introductions, discussions, and member activities can be added here as the platform grows.</p>{user ? <button type="button" className="primary-button" onClick={() => void join()} disabled={joined}>{joined ? 'Joined' : 'Join community'}</button> : <Link className="primary-button button-link" to="/login">Sign in to join</Link>}</div></article>;
}
