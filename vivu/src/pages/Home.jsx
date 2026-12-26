import { useState } from 'react';
import TourCard from '../components/TourCard';
import useList from '../utils/useList';

export default function Home() {
  const { list, status } = useList('tours');
  const [keyword, setKeyword] = useState('');
  const [region, setRegion] = useState('');
  const tours = list.filter(
    (tour) => tour.name.toLowerCase().includes(keyword.toLowerCase()) && (!region || tour.region === region)
  );

  return (
    <main>
      <section className="hero"><h1>Đi đâu cuối tuần này?</h1></section>
      <div className="search">
        <input placeholder="Tìm điểm đến" value={keyword} onChange={(e) => setKeyword(e.target.value)} />
        <select value={region} onChange={(e) => setRegion(e.target.value)}>
          <option value="">Cả ba miền</option>
          <option>Bắc</option><option>Trung</option><option>Nam</option>
        </select>
      </div>
      <section className="container">
        {status || tours.map((tour) => <TourCard key={tour.id} tour={tour} />)}
        {!status && !tours.length && <p>Chưa có tour phù hợp, hãy thử từ khóa khác.</p>}
      </section>
    </main>
  );
}
