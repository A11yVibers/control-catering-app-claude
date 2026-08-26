import { Link } from 'react-router-dom';
import { usePageTitle } from '../hooks/usePageTitle';

export function NotFoundPage() {
  usePageTitle('Page not found');

  return (
    <div className="page-header">
      <h1>Page not found</h1>
      <p>The page you're looking for doesn't exist.</p>
      <p>
        <Link to="/" className="button button-primary">
          Return to the home page
        </Link>
      </p>
    </div>
  );
}
