import { Link } from 'react-router-dom';

export default function LoginPage() {
  return (
    <div>
      <h1>LoginPage</h1>
      <Link to="/">Back to Home</Link> |<Link to="/profile">Profile</Link>
    </div>
  );
}
