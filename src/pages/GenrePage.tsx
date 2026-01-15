import { useParams, Link } from 'react-router-dom';

export default function GenrePage() {
  const { id } = useParams();

  return (
    <div>
      <h1>GenrePage - {id}</h1>
      <Link to="/">Back to Home</Link>
    </div>
  );
}
