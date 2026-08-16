import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="container-x py-24 text-center">
      <p className="font-serif text-6xl text-forest">404</p>
      <p className="mt-3 font-serif text-2xl text-forest">This page wandered off the backwaters.</p>
      <Link to="/" className="btn-primary mt-6">Back home</Link>
    </div>
  );
}
