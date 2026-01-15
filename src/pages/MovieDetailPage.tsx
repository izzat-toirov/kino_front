import { useParams, Link } from 'react-router-dom';

export default function MovieDetailPage() {
  const { id } = useParams();

  return (
    <div>
      <h1>MovieDetailPage - {id}</h1>
      <Link to="/">Back to Home</Link>
    </div>
  );
}
