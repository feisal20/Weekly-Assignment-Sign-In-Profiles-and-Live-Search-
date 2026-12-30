import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
export function NotFoundPage() { return <section className="not-found"><span className="error-code">404</span><h1>This page took a wrong turn.</h1><p>The page you're looking for doesn't exist or may have moved.</p><Link className="back-link" to="/"><ArrowLeft size={16} /> Back to home</Link></section>; }
