import { communities, type Community } from '../data';
// Replace this local adapter with fetch('/api/communities?...', { signal }) when the API is available.
export async function searchCommunities(query: string, signal: AbortSignal): Promise<Community[]> {
  await new Promise<void>((resolve, reject) => {
    const timer = window.setTimeout(resolve, 120);
    signal.addEventListener('abort', () => { window.clearTimeout(timer); reject(new DOMException('Search cancelled', 'AbortError')); }, { once: true });
  });
  if (signal.aborted) throw new DOMException('Search cancelled', 'AbortError');
  const term = query.trim().toLowerCase();
  if (!term) return communities;
  return communities.filter((community) => [community.name, community.category, community.description, community.location].some((value) => value.toLowerCase().includes(term)));
}
