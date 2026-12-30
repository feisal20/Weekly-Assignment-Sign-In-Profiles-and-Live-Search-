import { Search, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CommunityCard } from '../components/CommunityCard';
import { useDebounce } from '../hooks/useDebounce';
import { searchCommunities } from '../services/communitySearch';
import type { Community } from '../data';
export function CommunitiesPage() {
  const [query, setQuery] = useState(''); const debouncedQuery = useDebounce(query, 300);
  const [results, setResults] = useState<Community[]>([]); const [loading, setLoading] = useState(true); const [searchError, setSearchError] = useState('');
  useEffect(() => {
    const controller = new AbortController(); setLoading(true); setSearchError('');
    searchCommunities(debouncedQuery, controller.signal).then((items) => setResults(items)).catch((error: unknown) => { if (!(error instanceof DOMException && error.name === 'AbortError')) setSearchError('Search is temporarily unavailable. Please try again.'); }).finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [debouncedQuery]);
  return <>
    <section className="hero"><div className="hero-copy"><span className="eyebrow hero-eyebrow"><Users size={14} /> FIND YOUR PEOPLE</span><h1>Good things happen<br />when we <em>come together.</em></h1><p>Explore communities built around the things you care about. Meet people, share ideas, and make something meaningful.</p></div><div className="hero-orbit" aria-hidden="true"><span>c.</span><i /><b /><small /></div></section>
    <section className="directory-section"><div className="section-heading"><div><span className="eyebrow">THE DIRECTORY</span><h2>Explore communities</h2></div><span className="result-count">{loading ? 'Searching…' : `${results.length} communities`}</span></div>
      <div className="search-form"><Search size={19} /><input aria-label="Search communities" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by name, interest, or location…" /><button type="button" onClick={() => setQuery('')} disabled={!query}>Clear</button></div>
      {searchError ? <div className="empty-state"><p>{searchError}</p></div> : loading ? <div className="loading-state">Finding communities…</div> : results.length ? <div className="community-grid">{results.map((community) => <CommunityCard key={community.id} community={community} />)}</div> : <div className="empty-state"><Search size={25} /><h3>No communities found</h3><p>Try another name, interest, or location.</p><button className="text-button" onClick={() => setQuery('')}>Clear search</button></div>}
    </section>
  </>;
}
