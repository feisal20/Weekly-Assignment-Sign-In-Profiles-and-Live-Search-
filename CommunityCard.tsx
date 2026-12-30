import { ArrowUpRight, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Community } from '../data';

export function CommunityCard({ community }: { community: Community }) {
  return (
    <Link className="community-card" to={`/communities/${community.id}`}>
      <div className="community-art" style={{ background: community.accent }} aria-hidden="true">
        <span>{community.name.split(' ').map((word) => word[0]).join('').slice(0, 2)}</span>
      </div>
      <div className="community-card-body">
        <span className="eyebrow">{community.category}</span>
        <div className="card-title-row"><h2>{community.name}</h2><ArrowUpRight size={19} /></div>
        <p>{community.description}</p>
        <div className="card-meta"><span><Users size={15} /> {community.members.toLocaleString()} members</span><span>{community.location}</span></div>
      </div>
    </Link>
  );
}
