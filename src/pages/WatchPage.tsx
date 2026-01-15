import { useParams, Link } from 'react-router-dom';

export default function WatchPage() {
  const { episodeId } = useParams();

  return (
    <div>
      <h1>WatchPage - {episodeId}</h1>
      <Link to="/">Back to Home</Link>
    </div>
  );
}
