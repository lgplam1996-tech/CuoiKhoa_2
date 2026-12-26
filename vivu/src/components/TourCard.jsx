import { Link } from 'react-router-dom';
import { formatPrice } from '../utils/format';

export default function TourCard({ tour }) {
  return (
    <Link to={`/tour/${tour.id}`} className="card">
      <img src={tour.image} alt={tour.name} />
      <div>
        <h3>{tour.name}</h3>
        <p>{tour.description}</p>
        <strong>{formatPrice(tour.price)}</strong>, {tour.days} ngày
      </div>
    </Link>
  );
}
