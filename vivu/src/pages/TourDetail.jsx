import { useParams } from 'react-router-dom';
import BookingForm from '../components/BookingForm';
import useList from '../utils/useList';

export default function TourDetail() {
  const { id } = useParams();
  const { list, status } = useList('tours');
  const tour = list.find((item) => item.id === id);
  if (!tour) return <p className="container">{status || 'Không tìm thấy tour.'}</p>;

  return (
    <main className="container detail">
      <article>
        <img src={tour.image} alt={tour.name} />
        <h2>{tour.name}</h2>
        <p>{tour.description}</p>
      </article>
      <BookingForm tour={tour} />
    </main>
  );
}
