import { Link } from 'react-router-dom';

export default function ProfilePage() {
  return (
    <div>
      <h1>ProfilePage</h1>
      <Link to="/">Back to Home</Link> |<Link to="/login">Login</Link>
    </div>
  );
}
