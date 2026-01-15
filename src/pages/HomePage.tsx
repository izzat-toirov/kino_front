import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <div>
      <h1>HomePage</h1>
      <nav>
        <Link to="/login">Login</Link> |<Link to="/profile">Profile</Link>
      </nav>
    </div>
  );
}
